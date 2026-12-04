/* Shelby's Gin Bar v14: itallap az adatokból, élő nyitvatartási mondat, görgetésre kigyulladó palackok, egyszer előjövő fotók, lapozó vélemények. */
(function () {
  'use strict';
  var K = window.KIT;

  /* itallap: [név, leírás, ár]; a név és a leírás lehet [hu, de, en] */
  var TONIK = ['Tonik', 'Tonic', 'Tonic'];
  var ITALLAP = [
    { k: ['Gin & tonic', 'Gin & Tonic', 'Gin & tonic'], t: [
      ['Klasszikus', ['London dry gin és tonik', 'London Dry Gin und Tonic', 'London dry gin and tonic'], 2500],
      ['Citrus', ['Citrusos gin és tonik', 'Zitrus-Gin und Tonic', 'Citrus gin and tonic'], 2600],
      ['Ladies Dream', ['Pink gin és wildberry tonik', 'Pink Gin und Wildberry-Tonic', 'Pink gin and wild berry tonic'], 2600],
      ['Virgin', ['Alkoholmentes gin és tonik', 'Alkoholfreier Gin und Tonic', 'Alcohol-free gin and tonic'], 2500]
    ] },
    { k: ['A ház ajánlata, 4 cl', 'Empfehlung des Hauses, 4 cl', 'House selection, 4 cl'],
      al: ['A tonikot a pultnál választhatja mellé: Fever-Tree, Thomas Henry, Schweppes vagy Kinley.', 'Das Tonic wählen Sie an der Bar dazu: Fever-Tree, Thomas Henry, Schweppes oder Kinley.', 'Choose your tonic at the bar: Fever-Tree, Thomas Henry, Schweppes or Kinley.'], t: [
      ["Hendrick's", ['Rózsaszirom és uborka', 'Rosenblätter und Gurke', 'Rose petals and cucumber'], 2800],
      ['Gin Mare', ['Rozmaring, bazsalikom, olíva, kakukkfű', 'Rosmarin, Basilikum, Olive, Thymian', 'Rosemary, basil, olive, thyme'], 2800],
      ['Brockmans', ['Bogyós gyümölcsök és citrus', 'Beeren und Zitrus', 'Berries and citrus'], 2800],
      ['Monkey 47', ['47 féle alapanyag a Fekete-erdőből', '47 Zutaten aus dem Schwarzwald', '47 botanicals from the Black Forest'], 3800],
      ['Amuerte', ['Kokalevél és papaya', 'Kokablatt und Papaya', 'Coca leaf and papaya'], 4300],
      ['Opihr', ['Kardamom, koriander, gyömbér', 'Kardamom, Koriander, Ingwer', 'Cardamom, coriander, ginger'], 2600],
      ['Nordés', ['Menta, levendula, eukaliptusz', 'Minze, Lavendel, Eukalyptus', 'Mint, lavender, eucalyptus'], 2600]
    ] },
    { k: ['Koktélok és long drinkek', 'Cocktails und Longdrinks', 'Cocktails and long drinks'], t: [
      ['Gin Fizz', null, 2400], [['Kotyogós gin-tonik', 'Gin Tonic im Glas', 'Gin and tonic in a jar'], null, 2600], ["Hendrick's Basil Smash", null, 3300],
      ['Gin Gimlet', null, 2200], [['Gin-shot', 'Gin-Shot', 'Gin shot'], ['2 cl', '2 cl', '2 cl'], 900], ['Gentleman Sour', null, 3300],
      ['Cosmopolitan', null, 2700], ['White Lady', null, 2600], ['Daiquiri', null, 2200], ['Cape Codder', null, 2600],
      ['Cucumber Cooler', null, 2600], ['Aperol Spritz', ['Proseccóval', 'mit Prosecco', 'with prosecco'], 2700], ['Hugo', null, 2400],
      [['Tatratea koktél', 'Tatratea-Cocktail', 'Tatratea cocktail'], null, 2400]
    ] },
    { k: ['Alkoholmentes', 'Alkoholfrei', 'Alcohol-free'], t: [
      [['Limonádé', 'Limonade', 'Lemonade'], ['Lime, bodza vagy málna', 'Limette, Holunder oder Himbeere', 'Lime, elderflower or raspberry'], 1400],
      ['Special Ice Tea', null, 1200], ['Thomas Henry', TONIK, 1200], ['Fever-Tree Indian', TONIK, 1200], ['Fever-Tree Mediterranean', TONIK, 1200],
      ['Schweppes Wild Berry', null, 800], ['Schweppes Tonic', null, 800], ['Kinley', null, 800],
      [['Tőzegáfonya', 'Cranberry', 'Cranberry'], null, 900], ['Coca-Cola', null, 790], ['Red Bull', null, 1200],
      [['Theodora szénsavmentes víz', 'Theodora stilles Wasser', 'Theodora still water'], null, 690]
    ] },
    { k: ['Harapnivaló', 'Kleinigkeiten', 'Bites'], t: [
      [['Nachos-tál', 'Nachos-Teller', 'Nachos platter'], null, 2500],
      [['Mediterrán sajttál', 'Mediterraner Käseteller', 'Mediterranean cheese platter'], null, 4500]
    ] }
  ];
  function ar(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function itallap() {
    var box = K.$('[data-itallap]'); if (!box) return;
    box.innerHTML = ITALLAP.map(function (c) {
      return '<div class="kat"><h3>' + K.esc(K.L(c.k)) + '</h3>' + (c.al ? '<p class="kat__al">' + K.esc(K.L(c.al)) + '</p>' : '') + '<ul>' +
        c.t.map(function (i) {
          return '<li><span class="kat__nev">' + K.esc(K.L(i[0])) + '</span><span class="kat__ar">' + ar(i[2]) + ' Ft</span>' +
            (i[1] ? '<span class="kat__le">' + K.esc(K.L(i[1])) + '</span>' : '') + '</li>';
        }).join('') + '</ul></div>';
    }).join('');
  }
  K.setLang(K.lang, false);
  itallap();
  if (K.renderHours) K.renderHours();

  /* ma este: egy mondat a bevezetőben és a nyitvatartásnál */
  var ON = ['vasárnap', 'hétfőn', 'kedden', 'szerdán', 'csütörtökön', 'pénteken', 'szombaton'];
  function mins(s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; }
  function hm(m) { m = m % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  function ig(t) {
    var m = mins(t);
    if (m === 1440) return ['éjfélig', 'bis Mitternacht', 'until midnight'];
    if (m > 1440) { var o = Math.floor((m - 1440) / 60); return ['hajnali ' + o + '-ig', 'bis ' + o + ' Uhr nachts', 'until ' + o + ' am']; }
    return [hm(m) + '-ig', 'bis ' + hm(m), 'until ' + hm(m)];
  }
  function elo() {
    if (!K.openStatus) return;
    var s = K.openStatus(), t;
    if (s.open) { var x = ig(s.till); t = ['Most nyitva, ' + x[0] + '.', 'Jetzt geöffnet, ' + x[1] + '.', 'Open now, ' + x[2] + '.']; }
    else if (s.when >= 0) {
      var at = hm(mins(s.at));
      if (s.when === 0) t = ['Ma este ' + at + '-kor nyitunk.', 'Heute ab ' + at + ' geöffnet.', 'Open tonight from ' + at + '.'];
      else if (s.when === 1) t = ['Ma zárva, holnap ' + at + '-kor nyitunk.', 'Heute geschlossen, morgen ab ' + at + '.', 'Closed today, open tomorrow from ' + at + '.'];
      else t = ['Ma zárva, ' + ON[s.day] + ' ' + at + '-kor nyitunk.', 'Heute geschlossen, ' + K.DAYS[s.day][1] + ' ab ' + at + '.', 'Closed today, open ' + K.DAYS[s.day][2] + ' from ' + at + '.'];
    } else t = ['', '', ''];
    K.$$('[data-elo]').forEach(function (el) { el.textContent = K.L(t); });
  }
  K.onLang(elo); elo(); setInterval(elo, 30000);

  var fut = [], raf = 0;
  function frissit() { fut.forEach(function (f) { f(); }); }
  addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; frissit(); }); }, { passive: true });

  /* fejléc: a fotó fölött átlátszó, utána sötét alapon */
  var fej = K.$('[data-fejlec]'), lent = null;
  function heroMer() {}
  fut.push(function () {
    var l = scrollY > 40;
    if (l !== lent) { lent = l; fej.classList.toggle('is-lent', l); }
  });

  /* a fal fényének színe: részenként, a gineknél a soron lévő palack színe */
  var szak = 'top', SZAK = { top: '#ffb35c', pince: '#ff5a3c', itallap: '#b48cff', velemenyek: '#ff9a7a', nyitva: '#e6b75e' };
  function feny(c) { K.html.style.setProperty('--feny', c); }
  if ('IntersectionObserver' in window) {
    var szIo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; szak = e.target.id;
        feny(szak === 'ginek' ? GIN[Math.max(aktiv, 0)][1] : SZAK[szak] || '#ffb35c');
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    setTimeout(function () { ['top', 'ginek', 'pince', 'itallap', 'velemenyek', 'nyitva'].forEach(function (id) { var el = document.getElementById(id); if (el) szIo.observe(el); }); }, 0);
  }

  /* hét gin: görgetésre egymás után kigyulladnak, alattuk a soron lévő neve */
  var GIN = [
    ['Gin Mare', '#cfe0ff', ['Olíva, kakukkfű, rozmaring, bazsalikom', 'Olive, Thymian, Rosmarin, Basilikum', 'Olive, thyme, rosemary, basil'], 2800],
    ['The Botanist', '#fff0d6', ['Islay Dry Gin, 22 növénnyel Islay szigetéről', 'Islay Dry Gin mit 22 Pflanzen von der Insel Islay', 'Islay dry gin with 22 botanicals foraged on the island'], 0],
    ['Bobby’s', '#f3ead8', ['Holland dry gin Schiedamból', 'Niederländischer Dry Gin aus Schiedam', 'Dutch dry gin from Schiedam'], 0],
    ['Albert Michler', '#ffbf4d', ['Green Gin', 'Green Gin', 'Green Gin'], 0],
    ['Tanqueray', '#4dff6a', ['London Dry Gin, 1830 óta', 'London Dry Gin, seit 1830', 'London dry gin, since 1830'], 0],
    ['Opihr', '#ffb070', ['Kardamom, koriander, gyömbér', 'Kardamom, Koriander, Ingwer', 'Cardamom, coriander, ginger'], 2600],
    ['Whitley Neill', '#ff3d5a', ['Málnás gin', 'Himbeer-Gin', 'Raspberry gin'], 0]
  ];
  var gSec = K.$('[data-ginek]'), gSor = K.$('[data-ginsor]'), gins = K.$$('.gin'), gInfo = K.$('.ginek__info'), gNev = K.$('[data-ginnev]'), gLe = K.$('[data-ginle]');
  var erinto = K.html.classList.contains('erinto'), aktiv = -1, csereT = 0;
  function ginIr() { var g = GIN[Math.max(aktiv, 0)]; gNev.textContent = g[0]; gLe.innerHTML = K.esc(K.L(g[2])) + (g[3] ? ' <span>' + ar(g[3]) + ' Ft / 4 cl</span>' : ''); }
  function setAktiv(i) {
    if (i === aktiv) return;
    var elso = aktiv < 0; aktiv = i; if (szak === 'ginek') feny(GIN[i][1]);
    gins.forEach(function (li, j) { li.classList.toggle('is-be', erinto ? j === i : j <= i); });
    if (elso || K.reduced) { ginIr(); return; }
    gInfo.classList.add('is-csere'); clearTimeout(csereT);
    csereT = setTimeout(function () { ginIr(); gInfo.classList.remove('is-csere'); }, 300);
  }
  K.onLang(ginIr);
  K.html.classList.add('gin-js');
  var gT = 0, gH = 0;
  function ginMer() { var r = gSec.getBoundingClientRect(); gT = r.top + scrollY; gH = r.height - innerHeight; }
  if (!erinto) {
    fut.push(function () {
      var p = gH > 0 ? Math.max(0, Math.min(1, (scrollY - gT) / gH)) : 0;
      setAktiv(Math.min(GIN.length - 1, Math.floor(p * (GIN.length + 1))));
    });
  } else {
    var kozep = [];
    var gm = function () { kozep = gins.map(function (li) { return li.offsetLeft + li.offsetWidth / 2; }); };
    var gk = function () {
      var c = gSor.scrollLeft + gSor.clientWidth / 2, best = 0, bd = 1e9;
      kozep.forEach(function (x, j) { var d = Math.abs(x - c); if (d < bd) { bd = d; best = j; } });
      setAktiv(best);
    };
    var gr = 0;
    gSor.addEventListener('scroll', function () { if (!gr) gr = requestAnimationFrame(function () { gr = 0; gk(); }); }, { passive: true });
    addEventListener('load', function () { gm(); gk(); });
    gm(); gk();
  }
  setAktiv(Math.max(aktiv, 0));

  function meres() { heroMer(); ginMer(); if (erinto && gm) gm(); frissit(); }
  addEventListener('resize', meres);
  addEventListener('load', meres);
  if ('ResizeObserver' in window) new ResizeObserver(meres).observe(document.body);
  meres();

  /* „a szem hozzászokik a sötéthez”: képek és szövegek egyszer előjönnek a homályból */
  var io = null, latottKat = [];
  if ('IntersectionObserver' in window && !K.reduced) {
    K.html.classList.add('mozog');
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-lat'); io.unobserve(e.target);
        if (e.target.classList.contains('kat')) latottKat[e.target.getAttribute('data-k')] = 1;
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
    K.$$('.kep, .sotet').forEach(function (k) { io.observe(k); });
  }
  function figyelKat() {
    K.$$('.kat').forEach(function (k, n) {
      k.setAttribute('data-k', n);
      K.$$('li', k).forEach(function (li, i) { li.style.setProperty('--i', i); });
      if (!io || latottKat[n]) k.classList.add('is-lat'); else io.observe(k);
    });
  }
  figyelKat();
  K.onLang(function () { itallap(); figyelKat(); });

  /* bevezető: a kép lassan elúszik a szöveg mögött (csak egérrel) */
  var bKep = K.$('.bevezet__kep img'), bSec = K.$('.bevezet');
  if (bKep && bSec && !erinto && !K.reduced) {
    var bRaj = function () {
      var r = bSec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      bKep.style.transform = 'translate3d(0,' + (k * -38).toFixed(1) + 'px,0) scale(1.08)';
    };
    addEventListener('scroll', bRaj, { passive: true }); addEventListener('resize', bRaj); bRaj();
  }

  /* lent a pincében: a szakasz megáll, a képek egymás után egy-egy fényfoltból bontakoznak ki a sötétben */
  var pSec = K.$('[data-pince]'), pk = K.$$('.pkep'), pAkt = -2;
  function pinceRaj() {
    if (!pSec || !pk.length) return;
    var r = pSec.getBoundingClientRect(), hossz = r.height - innerHeight;
    var i = r.top > innerHeight * .3 ? -1 : Math.min(pk.length - 1, Math.max(0, Math.floor((-r.top + innerHeight * .3) / Math.max(1, hossz + innerHeight * .3) * pk.length)));
    if (i === pAkt) return; pAkt = i;
    pk.forEach(function (f, j) { f.classList.toggle('is-be', j <= i && j >= i - 1 ? j === i : false); f.classList.toggle('is-volt', j === i - 1); });
  }
  if (pSec) {
    K.html.classList.add('pince-allo');
    addEventListener('scroll', pinceRaj, { passive: true }); addEventListener('resize', pinceRaj); pinceRaj();
  }

  /* vélemények: egyszerre egy idézet, nevek nélkül; magától lapoz, a gomb a következőre visz */
  var idz = K.$$('.idezet'), iAkt = 0, iT = 0, kov = K.$('[data-kovetkezo]');
  function idezet(i) { iAkt = i; idz.forEach(function (q, j) { q.classList.toggle('is-be', j === i); }); }
  function idoz() { clearInterval(iT); if (!K.reduced) iT = setInterval(function () { idezet((iAkt + 1) % idz.length); }, 9000); }
  if (kov) kov.addEventListener('click', function () { idezet((iAkt + 1) % idz.length); idoz(); });
  if (idz.length) { idezet(0); idoz(); }

  /* a fal: a kurzor egy gyertyát visz. A fény magától is lobog (zajból, nem szabályos ritmusban), néha megbicsaklik,
     gyors mozgásra meginog és elhalványul, mint egy vitt gyertya lángja, megállva lassan megnyugszik. Érintőn a görgetés ingatja. */
  var falS = K.$('.fal__sotet'), falL = K.$('.fal__lang');
  addEventListener('load', function () { setTimeout(function () { K.html.classList.add('fal-be'); gyujt = performance.now(); }, 300); });
  var gyujt = 0;
  if (falS && falL) {
    var px = innerWidth * (erinto ? .5 : .3), py = innerHeight * (erinto ? .4 : .46), tx = px, ty = py;
    var zaj = 0, zCel = 0, zKov = 0, dip = 0, izg = 0, utY = scrollY;
    if (!erinto) addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    else addEventListener('resize', function () { tx = innerWidth * .5; ty = innerHeight * .4; });
    var lang = function (most) {
      var t = most / 1000;
      var dx = tx - px, dy = ty - py; px += dx * 0.075; py += dy * 0.075;
      var seb = erinto ? Math.abs(scrollY - utY) : Math.sqrt(dx * dx + dy * dy) * 0.075; utY = scrollY;
      izg += (Math.min(1, seb / 26) - izg) * (seb / 26 > izg ? 0.25 : 0.03);
      if (most > zKov) { zCel = Math.random() * 2 - 1; zKov = most + 70 + Math.random() * 110 * (1 - izg * .6); }
      zaj += (zCel - zaj) * (0.14 + izg * 0.2);
      if (Math.random() < 0.0022 + izg * 0.02) dip = Math.max(dip, 0.18 + Math.random() * 0.22);
      dip *= 0.92;
      var lassu = Math.sin(t * 0.83) * 0.55 + Math.sin(t * 2.17 + 1.3) * 0.3 + Math.sin(t * 5.9 + 0.4) * 0.15;
      var b = 1 + 0.07 * lassu + (0.1 + 0.12 * izg) * zaj - dip - 0.16 * izg;
      var g = gyujt ? Math.min(1, (most - gyujt) / 1400) : 0;
      b *= g < 1 ? (g < .18 ? g * 3.2 : g < .3 ? .58 - (g - .18) * 2 : .34 + (g - .3) * .94) : 1;
      var jx = zaj * (2 + 7 * izg), jy = lassu * 1.6 - izg * 5;
      var tr = 'translate3d(' + (px + jx).toFixed(1) + 'px,' + (py + jy).toFixed(1) + 'px,0) scale(';
      falS.style.transform = tr + (0.86 + 0.16 * b).toFixed(3) + ')';
      falL.style.transform = tr + (0.9 + 0.12 * b).toFixed(3) + ')';
      falL.style.opacity = Math.max(0, Math.min(1, 0.2 + 0.62 * b)).toFixed(3);
      requestAnimationFrame(lang);
    };
    if (K.reduced) { falS.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)'; falL.style.transform = falS.style.transform; falL.style.opacity = '.75'; }
    else requestAnimationFrame(lang);
  }

  /* apró karika kurzor, csak egérrel */
  if (!erinto && K.canHover) {
    var kar = document.createElement('div'); kar.className = 'karika'; kar.setAttribute('aria-hidden', 'true'); kar.innerHTML = '<i></i><b></b>';
    document.body.appendChild(kar); K.html.classList.add('van-karika');
    addEventListener('pointermove', function (e) { kar.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)'; kar.classList.add('is-on'); }, { passive: true });
    document.addEventListener('pointerover', function (e) { kar.classList.toggle('is-link', !!(e.target.closest && e.target.closest('a,button'))); });
    document.documentElement.addEventListener('pointerleave', function () { kar.classList.remove('is-on'); });
  }

  /* füst (js/fust.js): csak ha van rendes videokártya, nincs adatspórolás és nem kérték a mozgás csökkentését */
  var fustOk = !!window.Fust && !K.reduced && !(navigator.connection && navigator.connection.saveData) && !(navigator.deviceMemory && navigator.deviceMemory <= 2);

  /* nyitókép: a logó görgetésre felrepül a fejléc bal felső sarkába (egérrel a görgetéshez kötve, érintőn kisimítva),
     ott átadja a helyét a fejléc logójának */
  var hero = K.$('.hero'), heroCv = K.$('.hero__fust'), hImg = K.$('.hero__cim img'), fImg = K.$('.fejlec__logo img'), hFust = null;
  var L0 = null, L1 = null, lp = -1, logoNow = { x: 0, y: 0, w: 0, h: 0, p: 0 };
  function logoMer() {
    if (!hImg || !fImg) return;
    hImg.style.transform = 'none';
    var r = hImg.getBoundingClientRect(), f = fImg.getBoundingClientRect();
    L0 = { x: r.left, y: r.top + scrollY, w: r.width, h: r.height }; L1 = { x: f.left, y: f.top, w: f.width };
    lp = -1; logoRaj();
  }
  function logoRaj() {
    if (!L0) return;
    var p = Math.min(1, Math.max(0, scrollY / (innerHeight * .55)));
    var e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    var k = 1 + (L1.w / L0.w - 1) * e, x = (L1.x - L0.x) * e, y = L0.y + (L1.y - L0.y) * e - (L0.y - scrollY);
    if (p !== lp) { hImg.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + k.toFixed(4) + ')'; lp = p; }
    K.html.classList.toggle('logo-fent', p >= 1);
    logoNow = { x: L0.x + x, y: L0.y - scrollY + y, w: L0.w * k, h: L0.h * k, p: p };
  }
  if (hImg && fImg) {
    K.html.classList.add('logo-repul');
    addEventListener('scroll', logoRaj, { passive: true });
    addEventListener('resize', logoMer);
    if (document.readyState === 'complete') logoMer(); else addEventListener('load', logoMer);
    logoMer();
  }

  /* füst a logó mögül: a logó betűinek alakjából száll fel, nem pontokból. A betűk pontjait egyszer kiolvassuk
     a logó képéből, és minden képkockán ezekből néhány véletlen helyről engedünk fel kevés meleg füstet. */
  function logoPontok(kesz) {
    var im = new Image(); im.onload = function () {
      var W = 260, H = Math.round(W * im.naturalHeight / im.naturalWidth), c = document.createElement('canvas'); c.width = W; c.height = H;
      var x = c.getContext('2d'); x.drawImage(im, 0, 0, W, H);
      var d = x.getImageData(0, 0, W, H).data, pt = [];
      for (var yy = 1; yy < H; yy++) for (var xx = 0; xx < W; xx++) {
        var i = (yy * W + xx) * 4;
        /* csak a betűk felső széle: ahol a pont tele van, de fölötte üres (onnan bukik ki a füst) */
        if (d[i + 3] > 128 && d[i + 3 - W * 4] < 60) pt.push(xx / W, yy / H);
      }
      kesz(pt);
    };
    im.src = hImg.currentSrc || hImg.src;
  }
  if (fustOk && hero && heroCv && hImg) logoPontok(function (pt) {
    var n = pt.length / 2;
    if (!n) return;
    hFust = window.Fust(heroCv, {
      sim: erinto ? 80 : 128, dye: erinto ? 360 : 560, iters: erinto ? 10 : 16, scale: erinto ? .5 : .6,
      buoy: .8, weight: .02, wind: .06, curl: 24, velDiss: .4, smokeDiss: .3, heatDiss: .5, dens: 2.2, opacity: .9, fadeTop: .06,
      cool: [.52, .54, .58], warm: [.74, .66, .58], warm0: 5,
      emit: function (t, dt, add) {
        if (!L0 || logoNow.p >= 1) return;
        var r = heroCv.getBoundingClientRect(), lw = logoNow.w || L0.w, lh = logoNow.h || L0.h;
        var lx = (logoNow.w ? logoNow.x : L0.x) - r.left, ly = (logoNow.w ? logoNow.y : L0.y - scrollY) - r.top;
        for (var j = 0; j < 24; j++) {
          var q = (Math.random() * n | 0) * 2, u = pt[q], v = pt[q + 1];
          /* a füst sűrűsége lassan hullámzik végig a felirat mentén, így nem egyenletes lepel */
          var w = .35 + .65 * Math.max(0, Math.sin(t * .45 + u * 7.5) * .5 + Math.sin(t * .21 - u * 3.1) * .5);
          add((lx + u * lw) / r.width, (ly + v * lh) / r.height, .013, (Math.random() - .5) * .06, -.12, w * 20 * dt, w * 14 * dt);
        }
      }
    });
    if (!hFust) { heroCv.hidden = true; return; }
    new IntersectionObserver(function (es) { es[0].isIntersecting ? hFust.start() : hFust.stop(); }, { rootMargin: '20%' }).observe(hero);
    addEventListener('resize', function () { hFust.resize(); });
    var hEl = null;
    if (!erinto) hero.addEventListener('pointermove', function (e) {
      var r = heroCv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (hEl) hFust.stir(x, y, (x - hEl[0]) * r.width / r.height * 18, (y - hEl[1]) * 18, .05);
      hEl = [x, y];
    });
  });

  /* gombok: a szó betűire bontva (egymás után melegszenek fel); rámutatásra füst száll fel a szóból, nyomásra kifújja */
  function bont(g) {
    var el = g.querySelector('[data-i18n]') || g, szo = el.textContent;
    if (el.querySelector('.b')) return;
    g.setAttribute('aria-label', szo.trim());
    el.innerHTML = szo.split('').map(function (c, i) { return '<span class="b" aria-hidden="true" style="--i:' + i + '">' + (c === ' ' ? '&nbsp;' : K.esc(c)) + '</span>'; }).join('');
  }
  var gombok = K.$$('.gomb');
  gombok.forEach(bont); K.onLang(function () { gombok.forEach(bont); });

  var gCv = null, gFust = null, gUtolso = 0, gFut = false, gEmit = [];
  function gIndit() {
    if (gFust === false) return false;
    if (!gFust) {
      gCv = document.createElement('canvas'); gCv.className = 'gomb-fust'; gCv.setAttribute('aria-hidden', 'true'); document.body.appendChild(gCv);
      gFust = window.Fust(gCv, {
        sim: erinto ? 72 : 112, dye: erinto ? 300 : 440, iters: erinto ? 10 : 14, scale: erinto ? .5 : .55,
        buoy: .35, weight: .01, wind: .02, curl: 30, velDiss: .5, smokeDiss: .5, heatDiss: 1.1, dens: 2, opacity: .85, fadeTop: .02,
        cool: [.82, .82, .84], warm: [.92, .86, .8],
        emit: function (t, dt, add) {
          for (var i = gEmit.length - 1; i >= 0; i--) {
            var m = gEmit[i], r = m.g.getBoundingClientRect(), W = innerWidth, H = innerHeight;
            if (m.fuj) {
              /* kifújás: egy erős, szétterülő fújás a szó közepéből */
              for (var k = 0; k < 4; k++) add((r.left + r.width * (.2 + .2 * k)) / W, (r.top + r.height * .4) / H, .03, (k - 1.5) * .1, -.1 - Math.random() * .06, .7, .6);
              gEmit.splice(i, 1); continue;
            }
            if (!m.g.matches(':hover')) { gEmit.splice(i, 1); continue; }
            /* rámutatás: vékony füstszál száll fel a szó végéről, mint egy cigaretta parazsáról */
            add((r.right - r.height * .15) / W, (r.top + r.height * .2) / H, .0045, Math.sin(t * 3.1) * .015, -.1, 6 * dt, 5 * dt);
          }
          if (gEmit.length) gUtolso = t;
        }
      });
      if (!gFust) { gFust = false; gCv.remove(); return false; }
      addEventListener('resize', function () { gFust.resize(); });
    }
    if (!gFut) { gFust.start(); gFut = true; gFigyel(); }
    return true;
  }
  /* a szimuláció csak addig fut, amíg látszik füst: az utolsó kibocsátás után 7 mp-cel leáll */
  function gFigyel() {
    var kezd = performance.now(), ut = gUtolso;
    var chk = function () {
      if (!gFut) return;
      if (gEmit.length) { kezd = performance.now(); }
      if (performance.now() - kezd > 7000) { gFust.stop(); gFut = false; return; }
      setTimeout(chk, 500);
    };
    setTimeout(chk, 500);
  }
  if (fustOk) gombok.forEach(function (g) {
    if (!erinto) g.addEventListener('pointerenter', function () { if (gIndit()) gEmit.push({ g: g }); });
    g.addEventListener('pointerdown', function () {
      g.classList.add('is-fuj'); setTimeout(function () { g.classList.remove('is-fuj'); }, 260);
      if (gIndit()) gEmit.push({ g: g, fuj: true });
    });
  });
  else gombok.forEach(function (g) {
    g.addEventListener('pointerdown', function () { g.classList.add('is-fuj'); setTimeout(function () { g.classList.remove('is-fuj'); }, 260); });
  });

  K.startSmooth();
  K.html.classList.add('intro-done'); window.__kitReady = true;
})();

