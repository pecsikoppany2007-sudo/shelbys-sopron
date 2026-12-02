/* Shelby's Gin Bar: a pult hét palackja egymás után kigyullad, a pince fotóin felkapcsol a villany, az itallap az adatokból épül. */
(function () {
  'use strict';
  var K = window.KIT;
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    K.onResize(function () { ScrollTrigger.refresh(); });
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

  /* palackok: betöltés után balról jobbra kigyulladnak; kattintásra le- és felkapcsolhatók */
  var hero = K.$('.hero'), pal = K.$$('.palack');
  function fenyero() { hero.style.setProperty('--fenyero', (pal.filter(function (p) { return p.classList.contains('is-be'); }).length / pal.length).toFixed(3)); }
  function kapcsol(p, be) { p.classList.toggle('is-be', be); p.setAttribute('aria-pressed', String(be)); fenyero(); }
  pal.forEach(function (p) { p.addEventListener('click', function () { kapcsol(p, !p.classList.contains('is-be')); }); });
  function sorban() {
    if (K.reduced) { pal.forEach(function (p) { kapcsol(p, true); }); return; }
    pal.forEach(function (p, i) { setTimeout(function () { if (p.getAttribute('data-kezi') !== '1') kapcsol(p, true); }, 450 + i * 300); });
  }
  pal.forEach(function (p) { p.addEventListener('pointerdown', function () { p.setAttribute('data-kezi', '1'); }); });
  var kepek = K.$$('.palack__be').map(function (im) { return im.decode ? im.decode().catch(function () {}) : Promise.resolve(); });
  Promise.race([Promise.all(kepek), new Promise(function (r) { setTimeout(r, 2500); })]).then(sorban);

  /* fejléc háttere, ha már lejjebb vagyunk */
  var fej = K.$('[data-fejlec]'), lent = false;
  function fejHatter() { var l = scrollY > 40; if (l !== lent) { lent = l; fej.classList.toggle('is-lent', l); } }
  addEventListener('scroll', fejHatter, { passive: true }); fejHatter();

  /* fotók: felkapcsol a villany, amikor a kép harmada látszik */
  var io = 'IntersectionObserver' in window && !K.reduced ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-be'); io.unobserve(e.target); } });
  }, { threshold: 0.3 }) : null;
  K.$$('.kep').forEach(function (k) { if (io) io.observe(k); else k.classList.add('is-be'); });

  K.startSmooth();
  K.startCursor({ photo: '.kep img' });
  K.splitLines();
  K.html.classList.add('intro-done');
  window.__kitReady = true;
})();
