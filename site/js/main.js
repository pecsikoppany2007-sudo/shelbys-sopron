/* Shelby's Gin Bar v9: gyertyafény a nyitóképen, hét gin egymás után kigyullad és a terem felveszi a színét,
   a pincében képről képre felkapcsol a villany, az itallap az adatokból épül, a nyitvatartás visszaszámol. */
(function () {
  'use strict';
  var K = window.KIT;
  var erinto = !K.canHover || innerWidth <= 900;
  if (erinto) K.html.classList.add('erinto');
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  /* görgetési előrehaladás egy magas, ragadós szakaszon: 0..1 */
  /* a ragadós szakaszok helye gyorsítótárban: görgetés közben nincs layout-olvasás */
  var poz = [];
  function meres() { poz.forEach(function (p) { var r = p.el.getBoundingClientRect(); p.t = r.top + scrollY; p.h = r.height; }); }
  function halad(el) {
    var p = null; for (var i = 0; i < poz.length; i++) if (poz[i].el === el) p = poz[i];
    if (!p) { p = { el: el }; poz.push(p); meres(); }
    var h = p.h - innerHeight; return h > 0 ? clamp((scrollY - p.t) / h, 0, 1) : 0;
  }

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
  /* a kit csak az első [data-most] elemet tölti; a nyitvatartásnál ugyanaz a mondat még egyszer */
  function most() {
    var m = K.$$('[data-most]'); if (m.length < 2) return;
    m.slice(1).forEach(function (el) { el.textContent = m[0].textContent; el.classList.toggle('is-open', m[0].classList.contains('is-open')); });
  }
  K.onLang(itallap); K.onLang(most);
  K.setLang(K.lang, false);
  if (K.renderHours) K.renderHours();
  most(); setInterval(most, 60000);

  /* ---- a fény színe a gin színe: szakaszonként vált ---- */
  var fSzak = 'hero';
  function fenySzin(c) { K.html.style.setProperty('--feny', c); }
  var SZAK = { top: '#ffb35c', pince: '#ff4f3a', itallap: '#b48cff', velemenyek: '#ff8db0', nyitva: '#e6b75e' };
  if ('IntersectionObserver' in window) {
    var szIo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id; fSzak = id === 'top' ? 'hero' : id; holId = id; holIr(id);
        if (id === 'ginek') fenySzin(GIN[Math.max(aktiv, 0)][1]);
        else if (id === 'pince') fenySzin(PSZIN[Math.max(pAkt, 0)]);
        else fenySzin(SZAK[id] || '#d6b062');
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    setTimeout(function () { ['top', 'ginek', 'pince', 'itallap', 'velemenyek', 'nyitva'].forEach(function (id) { var el = document.getElementById(id); if (el) szIo.observe(el); }); }, 0);
  }

  /* ---- téglafal: a kurzor viszi a fényt (csak transform, nincs újrafestés) ---- */
  var falSz = K.$('.fal__szin'), falSo = K.$('.fal__sotet');
  if (falSz && !erinto && !K.reduced) {
    var fx = innerWidth / 2, fy = innerHeight * .42, tfx = fx, tfy = fy, ff = 0;
    var falLep = function () {
      fx += (tfx - fx) * .1; fy += (tfy - fy) * .1;
      var t = 'translate3d(' + fx.toFixed(1) + 'px,' + fy.toFixed(1) + 'px,0)'; falSz.style.transform = t; falSo.style.transform = t;
      ff = Math.abs(tfx - fx) + Math.abs(tfy - fy) > .3 ? requestAnimationFrame(falLep) : 0;
    };
    addEventListener('pointermove', function (e) { tfx = e.clientX; tfy = e.clientY; if (!ff) ff = requestAnimationFrame(falLep); }, { passive: true });
  }

  /* ---- sárgaréz táblák: a fény a kurzor helyén csúszik végig a fémen ---- */
  if (K.canHover) K.$$('.rez').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect(); b.style.setProperty('--bx', (e.clientX - r.left) + 'px'); b.style.setProperty('--by', (e.clientY - r.top) + 'px');
    });
  });

  /* ---- fejléc közepe: melyik részen jársz (a menü feliratából, így a nyelvvel együtt vált) ---- */
  var hol = K.$('[data-hol]'), holId = '';
  function holIr(id) {
    var a = id && id !== 'top' ? K.$('.menu a[href="#' + id + '"] span') : null, t = a ? a.textContent : '';
    if (!hol || hol.textContent === t) return;
    hol.textContent = t; hol.classList.toggle('is-uj', false); void hol.offsetWidth; hol.classList.add('is-uj');
  }
  K.onLang(function () { if (hol) hol.textContent = ''; holIr(holId); });

  /* ---- menü: a kijelölt sorhoz tartozó fotó áll be jobbra ---- */
  var mKep = K.$('[data-menu-kep]'), mLinkek = K.$$('.menu__lista a'), mSrc = '';
  function mMutat(a) {
    if (!mKep || !a) return; mLinkek.forEach(function (x) { x.classList.toggle('is-ki', x === a); });
    var src = a.getAttribute('data-kep'); if (src === mSrc) return; mSrc = src;
    mKep.classList.toggle('is-be', false);
    var i = new Image(); i.onload = function () { if (mSrc !== src) return; mKep.src = src; requestAnimationFrame(function () { mKep.classList.add('is-be'); }); }; i.src = src;
  }
  mLinkek.forEach(function (a) { a.addEventListener('pointerenter', function () { mMutat(a); }); a.addEventListener('focus', function () { mMutat(a); }); });
  var mGomb = K.$('[data-menu-gomb]');
  if (mGomb) mGomb.addEventListener('click', function () {
    if (mGomb.getAttribute('aria-expanded') !== 'true') return;
    var a = K.$('.menu a[href="#' + holId + '"]') || mLinkek[0]; mSrc = ''; mMutat(a);
  });

  /* ---- jobb tábla: a mai nap sora világít, ahogy az ajtón ---- */
  function maiSor() {
    var d = K.bud().d; K.$$('[data-tabla] [data-nap]').forEach(function (p) { p.classList.toggle('is-ma', p.getAttribute('data-nap').split(' ').indexOf(String(d)) > -1); });
  }
  maiSor(); setInterval(maiSor, 300000);

  /* ---- címek: szavanként gyulladnak ki ---- */
  function szavak(el) {
    var t = el.textContent.trim(); if (el.getAttribute('data-szoveg') === t) return; el.setAttribute('data-szoveg', t);
    el.innerHTML = t.split(/\s+/).map(function (w, k) { return '<span class="sz" style="--k:' + k + '">' + K.esc(w) + '</span>'; }).join(' ');
  }
  var gyul = K.$$('[data-gyul]');
  if (!K.reduced && 'IntersectionObserver' in window) {
    K.html.classList.add('gy-kesz');
    var gyIo = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-eg'); gyIo.unobserve(e.target); } }); }, { threshold: .6 });
    gyul.forEach(function (el) { szavak(el); gyIo.observe(el); });
    K.onLang(function () { gyul.forEach(function (el) { if (!el.hasAttribute('data-ma')) szavak(el); }); });
  }

  var fut = [];
  function frissit() { fut.forEach(function (f) { f(); }); }
  var raf = 0;
  addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; frissit(); }); }, { passive: true });
  addEventListener('resize', function () { meres(); frissit(); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { meres(); }).observe(document.body);
  addEventListener('load', function () { meres(); frissit(); setTimeout(function () { K.html.classList.add('fal-be'); }, 300); });

  /* a képernyőn kívül futó végtelen animációk (gyertya pislákolás, logó csillogás) álljanak meg */
  if ('IntersectionObserver' in window) {
    var allj = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('nem-lat', !e.isIntersecting); }); });
    K.$$('.hero, .labresz').forEach(function (el) { allj.observe(el); });
  }

  /* fejléc és a hero gyertyája */
  var fej = K.$('[data-fejlec]'), hero = K.$('.hero'), heroKep = K.$('[data-hero]'), lent = null;
  fut.push(function () {
    var y = scrollY, l = y > 40;
    if (l !== lent) { lent = l; fej.classList.toggle('is-lent', l); K.html.classList.toggle('lent', l); }
    if (y < innerHeight * 1.2) {
      var p = clamp(y / innerHeight, 0, 1);
      if (!K.reduced) heroKep.style.setProperty('--hy', (y * 0.32).toFixed(1) + 'px');
      hero.style.setProperty('--hfeny', (1 - p * 0.75).toFixed(3));
    }
  });
  if (!erinto && !K.reduced) {
    var cx = 57, cy = 44, tx = 57, ty = 44, fo = 0;
    hero.addEventListener('pointermove', function (e) {
      var r = heroKep.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 100; ty = (e.clientY - r.top) / r.height * 100;
      if (!fo) fo = requestAnimationFrame(kovet);
    });
    function kovet() {
      cx += (tx - cx) * 0.075; cy += (ty - cy) * 0.075;
      hero.style.setProperty('--mx', cx.toFixed(2) + '%'); hero.style.setProperty('--my', cy.toFixed(2) + '%');
      fo = (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.05) ? requestAnimationFrame(kovet) : 0;
    }
  }

  /* hét gin: görgetésre egymás után kigyulladnak, a terem felveszi a soron lévő palack színét */
  var GIN = [
    ['Gin Mare', '#cfe0ff', ['Olíva, kakukkfű, rozmaring, bazsalikom', 'Olive, Thymian, Rosmarin, Basilikum', 'Olive, thyme, rosemary, basil'], 2800],
    ['The Botanist', '#fff0d6', ['Islay Dry Gin, 22 növénnyel Islay szigetéről', 'Islay Dry Gin mit 22 Pflanzen von der Insel Islay', 'Islay dry gin with 22 botanicals foraged on the island'], 0],
    ['Bobby’s', '#f3ead8', ['Holland dry gin Schiedamból', 'Niederländischer Dry Gin aus Schiedam', 'Dutch dry gin from Schiedam'], 0],
    ['Albert Michler', '#ffbf4d', ['Green Gin', 'Green Gin', 'Green Gin'], 0],
    ['Tanqueray', '#4dff6a', ['London Dry Gin, 1830 óta', 'London Dry Gin, seit 1830', 'London dry gin, since 1830'], 0],
    ['Opihr', '#ffb070', ['Kardamom, koriander, gyömbér', 'Kardamom, Koriander, Ingwer', 'Cardamom, coriander, ginger'], 2600],
    ['Whitley Neill', '#ff3d5a', ['Málnás gin', 'Himbeer-Gin', 'Raspberry gin'], 0]
  ];
  var gSec = K.$('[data-ginek]'), gSor = K.$('[data-ginsor]'), gins = K.$$('.gin'), gNev = K.$('[data-ginnev]'), gLe = K.$('[data-ginle]'), gSzam = K.$('[data-ginszam]');
  var aktiv = -1, csereT = 0;
  function ginLe() {
    var g = GIN[Math.max(aktiv, 0)];
    gLe.innerHTML = K.esc(K.L(g[2])) + (g[3] ? ' <span>· ' + ar(g[3]) + ' Ft / 4 cl</span>' : '');
  }
  function aria(li) { li.querySelector('button').setAttribute('aria-pressed', String(li.classList.contains('is-be') && !li.classList.contains('is-ki'))); }
  function szin() { var s = gSec.classList.contains('is-sotet') ? '#0d0b0a' : GIN[Math.max(aktiv, 0)][1]; gSec.style.setProperty('--aktiv', s); if (fSzak === 'ginek') fenySzin(gSec.classList.contains('is-sotet') ? '#6b5a48' : s); }
  function setAktiv(i) {
    if (i === aktiv) return;
    aktiv = i;
    gins.forEach(function (li, j) { var be = j <= i; if (be !== li.classList.contains('is-be')) { li.classList.toggle('is-be', be); aria(li); } });
    szin();
    gSzam.textContent = i + 1;
    gNev.classList.add('is-csere'); clearTimeout(csereT);
    csereT = setTimeout(function () { gNev.textContent = GIN[i][0]; ginLe(); gNev.classList.remove('is-csere'); }, K.reduced ? 0 : 260);
  }
  K.onLang(ginLe);
  gins.forEach(function (li) {
    li.querySelector('button').addEventListener('click', function () {
      if (!li.classList.contains('is-be')) { li.classList.add('is-be'); li.classList.remove('is-ki'); }
      else li.classList.toggle('is-ki');
      aria(li);
      /* rejtett apróság: ha mind a hetet lekapcsolják, sötét lesz a teremben */
      gSec.classList.toggle('is-sotet', gins.every(function (g) { return g.classList.contains('is-be') && g.classList.contains('is-ki'); }));
      szin();
    });
  });
  if (!erinto) {
    fut.push(function () {
      var f = halad(gSec) * (GIN.length - 0.6) - 0.2; f = clamp(f, 0, GIN.length - 1);
      gSor.style.setProperty('--x', f.toFixed(4));
      gins.forEach(function (li, j) { li.style.setProperty('--s', (1 - 0.48 * Math.min(1, Math.abs(j - f))).toFixed(3)); });
      setAktiv(Math.round(f));
    });
  } else {
    var kozep = [], gw = 1;
    var gm = function () { kozep = gins.map(function (li) { return li.offsetLeft + li.offsetWidth / 2; }); gw = gins[0].offsetWidth || 1; };
    var gk = function () {
      var c = gSor.scrollLeft + gSor.clientWidth / 2, best = 0, bd = 1e9;
      kozep.forEach(function (x, j) {
        var d = Math.abs(x - c);
        gins[j].style.setProperty('--s', (1 - 0.4 * Math.min(1, d / gw)).toFixed(3));
        if (d < bd) { bd = d; best = j; }
      });
      setAktiv(best);
    };
    gm(); addEventListener('resize', function () { gm(); gk(); });
    gSor.addEventListener('scroll', function () { requestAnimationFrame(gk); }, { passive: true });
    gk();
  }

  /* pince: képről képre, mindegyiknél felkapcsol a villany */
  var CAP = [['Le a lépcsőn', 'Die Treppe hinunter', 'Down the stairs'], ['A pult', 'Die Theke', 'The bar'], ['A hátsó polc', 'Das Regal hinter der Theke', 'The back shelf'],
    ['Fülke a boltív alatt', 'Nische unter dem Gewölbe', 'A niche under the vault'], ['Gyertya és gin a fülkében', 'Kerze und Gin in der Nische', 'Candle and gin in the niche'],
    ['A pult, a téglaboltozat alatt', 'Die Theke unter dem Ziegelgewölbe', 'The counter under the brick vault'],
    ['A boltív végén', 'Am Ende des Gewölbes', 'At the end of the vault']];
  var PSZIN = ['#ffae5c', '#ff4f3a', '#ff3d4a', '#ffc07a', '#ffb35c', '#ffcf8a', '#ff5a6e'];
  var pSec = K.$('[data-pince]'), pk = K.$$('.pince__kep'), pFel = K.$('[data-pfelirat]'), pAkt = -1;
  function pFelirat() { if (pAkt >= 0) pFel.textContent = K.L(CAP[pAkt]); }
  K.onLang(pFelirat);
  if (!erinto) {
    fut.push(function () {
      var p = halad(pSec) * pk.length, i = clamp(Math.floor(p), 0, pk.length - 1);
      pk[i].style.setProperty('--pp', clamp(p - i, 0, 1).toFixed(3));
      if (i !== pAkt) { pAkt = i; pk.forEach(function (f, j) { f.classList.toggle('is-be', j === i); }); pFelirat(); if (fSzak === 'pince') fenySzin(PSZIN[i]); }
    });
  }

  /* felkapcsolás, amikor a kép harmada látszik (érintős pince, ajtó) */
  var io = 'IntersectionObserver' in window && !K.reduced ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-lat'); io.unobserve(e.target); } });
  }, { threshold: 0.3 }) : null;
  K.$$(erinto ? '.pince__kep, .kep' : '.kep').forEach(function (k) { if (io) io.observe(k); else k.classList.add('is-lat'); });

  /* itallap: a bal oldali kép a kategóriához igazodik */
  var ik = K.$$('[data-ik]'), IKAT = [0, 1, 2, 3, 4];
  function kepKat(i) { ik.forEach(function (im, j) { im.classList.toggle('is-be', j === IKAT[i]); }); }
  var katIo = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) kepKat(+e.target.getAttribute('data-kat')); });
  }, { rootMargin: '-45% 0px -45% 0px' }) : null;
  function katFigyel() { K.$$('.kat').forEach(function (k, i) { k.setAttribute('data-kat', i); if (katIo) katIo.observe(k); }); }
  katFigyel(); K.onLang(function () { if (katIo) katIo.disconnect(); katFigyel(); });

  /* vélemények: egyszerre egy nagy idézet, magától lapoz, amíg valaki rá nem kattint */
  var idz = K.$$('.idezet'), igb = K.$$('[data-idezetgombok] button'), iAkt = 0, iT = 0;
  function idezet(i) { iAkt = i; idz.forEach(function (q, j) { q.classList.toggle('is-be', j === i); }); igb.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === i)); }); }
  igb.forEach(function (b, j) { b.addEventListener('click', function () { clearInterval(iT); idezet(j); }); });
  if (!K.reduced) iT = setInterval(function () { idezet((iAkt + 1) % idz.length); }, 7000);

  /* ma este: nagy sor és visszaszámlálás */
  var ON = ['vasárnap', 'hétfőn', 'kedden', 'szerdán', 'csütörtökön', 'pénteken', 'szombaton'];
  function mins(s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; }
  function hm(m) { m = m === 1440 ? 1440 : m % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  function ig(t) {
    var m = mins(t);
    if (m === 1440) return ['éjfélig', 'bis Mitternacht', 'until midnight'];
    if (m > 1440) { var o = Math.floor((m - 1440) / 60); return ['hajnali ' + o + '-ig', 'bis ' + o + ' Uhr nachts', 'until ' + o + ' am']; }
    return [hm(m) + '-ig', 'bis ' + hm(m), 'until ' + hm(m)];
  }
  function ido(r) {
    var o = Math.floor(r / 60), p = r % 60;
    return [(o ? o + ' óra ' : '') + p + ' perc', (o ? o + ' Std. ' : '') + p + ' Min.', (o ? o + ' h ' : '') + p + ' min'];
  }
  var dMa = K.$('[data-ma]'), dHatra = K.$('[data-hatra]');
  function maEste() {
    if (!dMa || !K.openStatus) return;
    var s = K.openStatus(), b = K.bud(), r, t, h;
    if (s.open) {
      var x = ig(s.till); t = ['Most nyitva, ' + x[0], 'Jetzt geöffnet, ' + x[1], 'Open now, ' + x[2]];
      r = mins(s.till) - b.m; if (r >= 1440) r -= 1440;
      h = ido(r); h = ['Zárásig még ' + h[0], 'Noch ' + h[1] + ' bis Schluss', 'Closing in ' + h[2]];
    } else if (s.when >= 0) {
      var at = hm(mins(s.at));
      if (s.when === 0) t = ['Ma este ' + at + '-kor nyitunk', 'Heute ab ' + at + ' geöffnet', 'Open tonight from ' + at];
      else if (s.when === 1) t = ['Ma zárva, holnap ' + at + '-kor nyitunk', 'Heute geschlossen, morgen ab ' + at, 'Closed today, open tomorrow from ' + at];
      else t = ['Ma zárva, ' + ON[s.day] + ' ' + at + '-kor nyitunk', 'Heute geschlossen, ' + K.DAYS[s.day][1] + ' ab ' + at, 'Closed today, open ' + K.DAYS[s.day][2] + ' from ' + at];
      r = s.when * 1440 + mins(s.at) - b.m;
      h = r < 1440 ? ido(r) : null;
      h = h ? ['Nyitásig még ' + h[0], 'Noch ' + h[1] + ' bis zur Öffnung', 'Opening in ' + h[2]] : ['', '', ''];
    } else { t = ['', '', '']; h = ['', '', '']; }
    var uj = K.L(t); if (dMa.getAttribute('data-szoveg') !== uj) { dMa.textContent = uj; if (K.html.classList.contains('gy-kesz')) szavak(dMa); }
    dHatra.textContent = K.L(h);
    /* az ajtó fölötti lámpák csak nyitvatartás alatt égnek */
    var aj = K.$('.nyitva__ajto'); if (aj) aj.classList.toggle('is-zarva', !s.open);
  }
  K.onLang(maEste); maEste(); setInterval(maEste, 30000);

  frissit();
  K.startSmooth();
  K.startCursor({ photo: '.kep img' });
  /* ---- nyitás: munkamenetenként egyszer; kattintás, görgetés, billentyű kihagyja ---- */
  function kesz() { K.html.classList.add('intro-done'); window.__kitReady = true; }
  var ny = K.$('#nyito');
  if (!ny || !K.html.classList.contains('ny-fut') || !ny.animate) { if (ny) ny.parentNode.removeChild(ny); K.html.classList.remove('ny-fut', 'intro-on'); kesz(); }
  else {
    try { sessionStorage.setItem('shelbys-intro', '1'); } catch (e) {}
    var nyl = K.$('.nyito__logo', ny), anims = [];
    anims.push(nyl.animate([{ filter: 'brightness(.1)' }, { filter: 'brightness(.1)', offset: .18 }, { filter: 'brightness(1.15)', offset: .26 }, { filter: 'brightness(.18)', offset: .32 },
      { filter: 'brightness(.95)', offset: .42 }, { filter: 'brightness(.35)', offset: .48 }, { filter: 'brightness(1.05)', offset: .6 }, { filter: 'brightness(1)' }], { duration: 1500, fill: 'forwards' }));
    anims.push(nyl.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }], { duration: 1200, delay: 1800, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' }));
    var nyKi = ny.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 1900, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' });
    anims.push(nyKi);
    var feloldT = setTimeout(function () { K.html.classList.remove('ny-fut', 'intro-on'); }, 1950);
    var kihagy = function () { clearTimeout(feloldT); K.html.classList.remove('ny-fut', 'intro-on'); anims.forEach(function (a) { a.finish(); }); };
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) { addEventListener(ev, kihagy, { once: true, passive: true }); });
    nyKi.onfinish = function () { if (ny.parentNode) ny.parentNode.removeChild(ny); kesz(); };
  }
})();
