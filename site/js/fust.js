/* Füst, ami füstként viselkedik: kis folyadékszimuláció a videokártyán (WebGL2). A levegő viszi,
   a meleg füst felszáll, az örvények tovább csavarodnak, az egér belekavar. Csak sötét háttér fölött.
   Fust(canvas, { emit(t, dt, add), sim, dye, iters, ... }) -> { start, stop, resize, stir, warm } vagy null */
(function () {
  'use strict';

  var VS = '#version 300 es\nprecision highp float;in vec2 aP;uniform vec2 tx;out vec2 vUv,vL,vR,vT,vB;' +
    'void main(){vUv=aP*.5+.5;vL=vUv-vec2(tx.x,0.);vR=vUv+vec2(tx.x,0.);vT=vUv+vec2(0.,tx.y);vB=vUv-vec2(0.,tx.y);gl_Position=vec4(aP,0.,1.);}';
  var H = '#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 vUv,vL,vR,vT,vB;out vec4 o;';
  var FS = {
    /* up to 8 soft splats in one pass; mode 0 adds .xy (velocity), mode 1 adds .zw (smoke, heat) */
    splat: H + 'uniform sampler2D uT;uniform float asp;uniform int n,mode;uniform vec4 sp[8],sa[8];' +
      'void main(){vec4 c=texture(uT,vUv);vec2 add=vec2(0.);for(int i=0;i<8;i++){if(i>=n)break;vec2 p=vUv-sp[i].xy;p.x*=asp;' +
      'float k=exp(-dot(p,p)/sp[i].z);add+=k*(mode==0?sa[i].xy:sa[i].zw);}o=c+vec4(add,0.,0.);}',
    advect: H + 'uniform sampler2D uV,uS;uniform vec2 vtx;uniform float dt;uniform vec4 diss;' +
      'void main(){vec2 c=vUv-dt*texture(uV,vUv).xy*vtx;vec4 s=texture(uS,c);' +
      'if(c.x<0.||c.x>1.||c.y<0.||c.y>1.)s=vec4(0.);o=s/(1.+diss*dt);}',
    curl: H + 'uniform sampler2D uV;void main(){float L=texture(uV,vL).y,R=texture(uV,vR).y,T=texture(uV,vT).x,B=texture(uV,vB).x;o=vec4(.5*(R-L-T+B),0.,0.,1.);}',
    vort: H + 'uniform sampler2D uV,uC;uniform float curl,dt;' +
      'void main(){float L=texture(uC,vL).x,R=texture(uC,vR).x,T=texture(uC,vT).x,B=texture(uC,vB).x,C=texture(uC,vUv).x;' +
      'vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+1e-4;f*=curl*C;f.y*=-1.;' +
      'o=vec4(clamp(texture(uV,vUv).xy+f*dt,-400.,400.),0.,1.);}',
    /* warm smoke rises, dense cool smoke sinks a little, a slow breeze grows with height */
    force: H + 'uniform sampler2D uV,uD;uniform float dt,buoy,weight;uniform vec2 wind;' +
      'void main(){vec4 d=texture(uD,vUv);vec2 v=texture(uV,vUv).xy;v.y+=dt*(buoy*d.g-weight*d.r);v+=dt*wind*(.25+vUv.y);o=vec4(v,0.,1.);}',
    div: H + 'uniform sampler2D uV;void main(){float L=texture(uV,vL).x,R=texture(uV,vR).x,T=texture(uV,vT).y,B=texture(uV,vB).y;o=vec4(.5*(R-L+T-B),0.,0.,1.);}',
    scale: H + 'uniform sampler2D uT;uniform float k;void main(){o=texture(uT,vUv)*k;}',
    press: H + 'uniform sampler2D uP,uDv;void main(){float L=texture(uP,vL).x,R=texture(uP,vR).x,T=texture(uP,vT).x,B=texture(uP,vB).x;' +
      'o=vec4((L+R+B+T-texture(uDv,vUv).x)*.25,0.,0.,1.);}',
    grad: H + 'uniform sampler2D uP,uV;void main(){float L=texture(uP,vL).x,R=texture(uP,vR).x,T=texture(uP,vT).x,B=texture(uP,vB).x;' +
      'o=vec4(texture(uV,vUv).xy-vec2(R-L,T-B),0.,1.);}',
    /* light from the fire below and in front: the density slope gives the smoke a rounded, lit surface */
    show: H + 'uniform sampler2D uD;uniform vec2 dtx;uniform float op,dens,fadeTop;uniform vec3 cool,warm;' +
      'void main(){vec4 d=texture(uD,vUv);float r=max(d.r,0.);' +
      'float l=texture(uD,vUv-vec2(dtx.x,0.)).r,rr=texture(uD,vUv+vec2(dtx.x,0.)).r,t=texture(uD,vUv+vec2(0.,dtx.y)).r,b=texture(uD,vUv-vec2(0.,dtx.y)).r;' +
      'vec3 nr=normalize(vec3(l-rr,b-t,.18));float dif=clamp(dot(nr,normalize(vec3(.1,-.6,.8))),0.,1.);' +
      'float a=1.-exp(-r*dens);vec3 col=mix(cool,warm,clamp(d.g*1.6,0.,1.))*(.62+.5*dif);' +
      'a*=smoothstep(0.,.1,vUv.x)*smoothstep(1.,.9,vUv.x)*smoothstep(1.,fadeTop,vUv.y)*smoothstep(0.,.04,vUv.y)*op;' +
      'o=vec4(col*a,a);}'
  };

  function Smoke(canvas, o) {
    o = o || {};
    var gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null;
    if (!o.soft) {
      var ri = gl.getExtension('WEBGL_debug_renderer_info'), rn = ri ? String(gl.getParameter(ri.UNMASKED_RENDERER_WEBGL)) : '';
      if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(rn)) return null;
    }
    gl.getExtension('OES_texture_float_linear');

    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var vs = sh(gl.VERTEX_SHADER, VS), P = {}, k;
    for (k in FS) {
      var p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS[k]));
      gl.bindAttribLocation(p, 0, 'aP'); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
      var u = {}, nu = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS), i;
      for (i = 0; i < nu; i++) { var nm = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, ''); u[nm] = gl.getUniformLocation(p, nm); }
      P[k] = { p: p, u: u };
    }
    var vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.disable(gl.BLEND);

    function fbo(w, h, ifmt, fmt) {
      var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, gl.HALF_FLOAT, null);
      var f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      return { t: t, f: f, w: w, h: h, ok: gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE };
    }
    function pair(w, h, ifmt, fmt) { var a = fbo(w, h, ifmt, fmt), b = fbo(w, h, ifmt, fmt); return { r: a, w: b, ok: a.ok && b.ok, swap: function () { var x = this.r; this.r = this.w; this.w = x; } }; }
    function kill(x) { if (!x) return; [x.r || x, x.w].forEach(function (y) { if (y) { gl.deleteTexture(y.t); gl.deleteFramebuffer(y.f); } }); }

    var simN = o.sim || 128, dyeN = o.dye || 512, iters = o.iters || 16;
    var V, D, C, Dv, Pr, W = 0, Hh = 0, sw, shh, dw, dh;
    function size() {
      var r = canvas.getBoundingClientRect(), q = o.scale || 0.6;
      var w = Math.max(32, Math.round(r.width * q)), h = Math.max(32, Math.round(r.height * q));
      if (w === W && h === Hh) return true;
      W = w; Hh = h; canvas.width = w; canvas.height = h;
      var asp = w / h;
      sw = asp >= 1 ? simN : Math.round(simN * asp); shh = asp >= 1 ? Math.round(simN / asp) : simN;
      dw = asp >= 1 ? dyeN : Math.round(dyeN * asp); dh = asp >= 1 ? Math.round(dyeN / asp) : dyeN;
      [V, D, C, Dv, Pr].forEach(kill);
      V = pair(sw, shh, gl.RG16F, gl.RG); D = pair(dw, dh, gl.RGBA16F, gl.RGBA);
      C = fbo(sw, shh, gl.R16F, gl.RED); Dv = fbo(sw, shh, gl.R16F, gl.RED); Pr = pair(sw, shh, gl.R16F, gl.RED);
      return V.ok && D.ok && C.ok && Dv.ok && Pr.ok;
    }
    if (!size()) return null;

    var unit = 0;
    function use(name, target, tx) {
      var q = P[name]; gl.useProgram(q.p); unit = 0;
      gl.uniform2f(q.u.tx, 1 / (tx ? tx[0] : sw), 1 / (tx ? tx[1] : shh));
      if (target) { gl.bindFramebuffer(gl.FRAMEBUFFER, target.f); gl.viewport(0, 0, target.w, target.h); }
      else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, Hh); }
      return q.u;
    }
    function tex(loc, t) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t.t); gl.uniform1i(loc, unit++); }
    function draw() { gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }

    /* splats, in canvas coordinates: x 0..1 from the left, y 0..1 from the top; velocities in canvas heights per second */
    var MAX = 48, spA = new Float32Array(MAX * 4), saA = new Float32Array(MAX * 4), ns = 0;
    function add(x, y, r, vx, vy, smoke, heat) {
      if (ns >= MAX) return;
      var i = ns * 4;
      spA[i] = x; spA[i + 1] = 1 - y; spA[i + 2] = r * r; spA[i + 3] = 0;
      saA[i] = vx * shh; saA[i + 1] = -vy * shh; saA[i + 2] = smoke || 0; saA[i + 3] = heat || 0;
      ns++;
    }
    /* nyolcasával egy menetben, több menetben ha több a folt */
    function splat(tgt, mode, tx) {
      for (var o0 = 0; o0 < ns; o0 += 8) {
        var u = use('splat', tgt.w, tx); tex(u.uT, tgt.r);
        gl.uniform1f(u.asp, W / Hh); gl.uniform1i(u.n, Math.min(8, ns - o0)); gl.uniform1i(u.mode, mode);
        gl.uniform4fv(u.sp, spA.subarray(o0 * 4, o0 * 4 + 32)); gl.uniform4fv(u.sa, saA.subarray(o0 * 4, o0 * 4 + 32)); draw(); tgt.swap();
      }
    }

    var cool = o.cool || [0.6, 0.58, 0.56], warm = o.warm || [0.98, 0.62, 0.36];
    var t0 = 0, tm = 0, raf = 0, run = false, lost = false;
    function step(dt) {
      ns = 0;
      if (o.emit) o.emit(tm, dt, add);
      if (stir.n) { add(stir.x, stir.y, stir.r, stir.vx, stir.vy, 0, 0); stir.n = 0; }
      var u;
      if (ns) { splat(V, 0); splat(D, 1, [dw, dh]); }
      u = use('curl', C); tex(u.uV, V.r); draw();
      u = use('vort', V.w); tex(u.uV, V.r); tex(u.uC, C); gl.uniform1f(u.curl, o.curl || 22); gl.uniform1f(u.dt, dt); draw(); V.swap();
      u = use('force', V.w); tex(u.uV, V.r); tex(u.uD, D.r); gl.uniform1f(u.dt, dt);
      gl.uniform1f(u.buoy, (o.buoy || 0.5) * shh); gl.uniform1f(u.weight, (o.weight || 0.04) * shh);
      var wx = (o.wind || 0.05) * (Math.sin(tm * 0.11) * 0.7 + Math.sin(tm * 0.27 + 1.3) * 0.3);
      gl.uniform2f(u.wind, wx * shh, 0); draw(); V.swap();
      u = use('div', Dv); tex(u.uV, V.r); draw();
      u = use('scale', Pr.w); tex(u.uT, Pr.r); gl.uniform1f(u.k, 0.8); draw(); Pr.swap();
      for (var i = 0; i < iters; i++) { u = use('press', Pr.w); tex(u.uP, Pr.r); tex(u.uDv, Dv); draw(); Pr.swap(); }
      u = use('grad', V.w); tex(u.uP, Pr.r); tex(u.uV, V.r); draw(); V.swap();
      u = use('advect', V.w); tex(u.uV, V.r); tex(u.uS, V.r); gl.uniform2f(u.vtx, 1 / sw, 1 / shh); gl.uniform1f(u.dt, dt);
      var vd = o.velDiss || 0.6; gl.uniform4f(u.diss, vd, vd, 0, 0); draw(); V.swap();
      u = use('advect', D.w, [dw, dh]); tex(u.uV, V.r); tex(u.uS, D.r); gl.uniform2f(u.vtx, 1 / sw, 1 / shh); gl.uniform1f(u.dt, dt);
      gl.uniform4f(u.diss, o.smokeDiss || 0.35, o.heatDiss || 1.6, 0, 0); draw(); D.swap();
    }
    function show() {
      var u = use('show', null, [dw, dh]); tex(u.uD, D.r);
      gl.uniform2f(u.dtx, 1 / dw, 1 / dh); gl.uniform1f(u.op, o.opacity || 0.8); gl.uniform1f(u.dens, o.dens || 1.6);
      gl.uniform1f(u.fadeTop, o.fadeTop || 0.7);
      gl.uniform3fv(u.cool, cool); gl.uniform3fv(u.warm, warm);
      draw();
    }
    function frame(now) {
      if (!run) return;
      raf = requestAnimationFrame(frame);
      var dt = t0 ? Math.min((now - t0) / 1000, 1 / 30) : 1 / 60; t0 = now; tm += dt;
      step(dt); show();
    }
    var stir = { n: 0, x: 0, y: 0, vx: 0, vy: 0, r: 0.04 };
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; run = false; cancelAnimationFrame(raf); if (o.onLost) o.onLost(); });

    /* start with some smoke already in the air, so it does not begin from nothing */
    function warmUp(sec) { for (var i = 0; i < sec * 30; i++) { tm += 1 / 30; step(1 / 30); } }
    warmUp(o.warm0 || 0);

    return {
      start: function () { if (run || lost) return; run = true; t0 = 0; raf = requestAnimationFrame(frame); },
      stop: function () { run = false; cancelAnimationFrame(raf); },
      resize: function () { if (!lost && !size()) { lost = true; run = false; } },
      warm: warmUp,
      /* the pointer pushes the air: x, y in canvas 0..1, velocity in canvas heights per second */
      stir: function (x, y, vx, vy, r) { stir.n = 1; stir.x = x; stir.y = y; stir.vx = vx; stir.vy = vy; stir.r = r || 0.04; }
    };
  }
  window.Fust = Smoke;
})();
