/* Shelby's Gin Bar v12: itallap az adatokból, élő nyitvatartási mondat, görgetésre kigyulladó palackok, egyszer előjövő fotók, lapozó vélemények. */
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
  K.onLang(itallap);
  K.setLang(K.lang, false);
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
  var fej = K.$('[data-fejlec]'), hero = K.$('.hero'), heroH = 0, lent = null;
  function heroMer() { heroH = hero ? hero.offsetHeight : 0; }
  fut.push(function () {
    var l = scrollY > heroH - fej.offsetHeight - 1;
    if (l !== lent) { lent = l; fej.classList.toggle('is-lent', l); }
  });

  /* hét gin: görgetésre egymás után kigyulladnak, alattuk a soron lévő neve */
  var GIN = [
    ['Gin Mare', ['Olíva, kakukkfű, rozmaring, bazsalikom', 'Olive, Thymian, Rosmarin, Basilikum', 'Olive, thyme, rosemary, basil'], 2800],
    ['The Botanist', ['Islay Dry Gin, 22 növénnyel Islay szigetéről', 'Islay Dry Gin mit 22 Pflanzen von der Insel Islay', 'Islay dry gin with 22 botanicals foraged on the island'], 0],
    ['Bobby’s', ['Holland dry gin Schiedamból', 'Niederländischer Dry Gin aus Schiedam', 'Dutch dry gin from Schiedam'], 0],
    ['Albert Michler', ['Green Gin', 'Green Gin', 'Green Gin'], 0],
    ['Tanqueray', ['London Dry Gin, 1830 óta', 'London Dry Gin, seit 1830', 'London dry gin, since 1830'], 0],
    ['Opihr', ['Kardamom, koriander, gyömbér', 'Kardamom, Koriander, Ingwer', 'Cardamom, coriander, ginger'], 2600],
    ['Whitley Neill', ['Málnás gin', 'Himbeer-Gin', 'Raspberry gin'], 0]
  ];
  var gSec = K.$('[data-ginek]'), gSor = K.$('[data-ginsor]'), gins = K.$$('.gin'), gInfo = K.$('.ginek__info'), gNev = K.$('[data-ginnev]'), gLe = K.$('[data-ginle]');
  var erinto = K.html.classList.contains('erinto'), aktiv = -1, csereT = 0;
  function ginIr() { var g = GIN[Math.max(aktiv, 0)]; gNev.textContent = g[0]; gLe.innerHTML = K.esc(K.L(g[1])) + (g[2] ? ' <span>' + ar(g[2]) + ' Ft / 4 cl</span>' : ''); }
  function setAktiv(i) {
    if (i === aktiv) return;
    var elso = aktiv < 0; aktiv = i;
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

  /* képek: egyszer előjönnek, amikor a harmaduk látszik */
  if ('IntersectionObserver' in window && !K.reduced) {
    K.html.classList.add('mozog');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-lat'); io.unobserve(e.target); } });
    }, { threshold: 0.25 });
    K.$$('.kep').forEach(function (k) { io.observe(k); });
  }

  /* vélemények: egyszerre egy idézet, magától lapoz, amíg valaki egy névre nem kattint */
  var idz = K.$$('.idezet'), igb = K.$$('[data-idezetgombok] button'), iAkt = 0, iT = 0;
  function idezet(i) { iAkt = i; idz.forEach(function (q, j) { q.classList.toggle('is-be', j === i); }); igb.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === i)); }); }
  igb.forEach(function (b, j) { b.addEventListener('click', function () { clearInterval(iT); idezet(j); }); });
  if (!K.reduced) iT = setInterval(function () { idezet((iAkt + 1) % idz.length); }, 8000);

  /* téglafal: a fény követi a kurzort, elengedve lassan visszaúszik középre */
  var vSec = K.$('.velemeny'), vF = K.$('.velemeny__feny');
  if (vSec && vF && K.canHover && !K.reduced) {
    var fx = 0, fy = 0, tx = 0, ty = 0, fr = 0;
    var fLep = function () {
      fx += (tx - fx) * 0.09; fy += (ty - fy) * 0.09;
      vF.style.transform = 'translate3d(' + fx.toFixed(1) + 'px,' + fy.toFixed(1) + 'px,0)';
      fr = Math.abs(tx - fx) + Math.abs(ty - fy) > 0.4 ? requestAnimationFrame(fLep) : 0;
    };
    var fMegy = function () { if (!fr) fr = requestAnimationFrame(fLep); };
    vSec.addEventListener('pointermove', function (e) { var r = vSec.getBoundingClientRect(); tx = e.clientX - r.left - r.width / 2; ty = e.clientY - r.top - r.height / 2; fMegy(); });
    vSec.addEventListener('pointerleave', function () { tx = 0; ty = 0; fMegy(); });
  }

  K.startSmooth();
  K.html.classList.add('intro-done'); window.__kitReady = true;
})();
