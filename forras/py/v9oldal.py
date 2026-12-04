# v9 index.html: a fej blokkot a beallit.py tölti, a palackok sorát innen generáljuk.  python3 forras/py/v9oldal.py
import re, pathlib
R = pathlib.Path(__file__).resolve().parents[2] / 'site'
old = (R / 'index.html').read_text()
fej = re.search(r'<!-- fej:.*?<!-- /fej -->', old, re.S).group(0)

# név, fájl, arány, fényszín, 560/1100 szélesség, leírás (címke vagy itallap), ár (ha az itallapon van)
B = [
    ('Gin Mare', 'ginmare', .4059, '#cfe0ff', 227, 446, ['Olíva, kakukkfű, rozmaring, bazsalikom', 'Olive, Thymian, Rosmarin, Basilikum', 'Olive, thyme, rosemary, basil'], 2800),
    ('The Botanist', 'botanist', .3131, '#fff0d6', 175, 344, ['Islay Dry Gin, 22 növénnyel Islay szigetéről', 'Islay Dry Gin mit 22 Pflanzen von der Insel Islay', 'Islay dry gin with 22 botanicals foraged on the island'], 0),
    ('Bobby’s', 'bobbys', .2593, '#f3ead8', 145, 285, ['Holland dry gin Schiedamból', 'Niederländischer Dry Gin aus Schiedam', 'Dutch dry gin from Schiedam'], 0),
    ('Albert Michler', 'michler', .3732, '#ffbf4d', 209, 411, ['Green Gin', 'Green Gin', 'Green Gin'], 0),
    ('Tanqueray', 'tanqueray', .3571, '#4dff6a', 200, 393, ['London Dry Gin, 1830 óta', 'London Dry Gin, seit 1830', 'London dry gin, since 1830'], 0),
    ('Opihr', 'opihr', .4307, '#ffb070', 241, 474, ['Kardamom, koriander, gyömbér', 'Kardamom, Koriander, Ingwer', 'Cardamom, coriander, ginger'], 2600),
    ('Whitley Neill', 'whitley', .3532, '#ff3d5a', 198, 389, ['Málnás gin', 'Himbeer-Gin', 'Raspberry gin'], 0),
]
pal = []
for i, (n, k, ar, c, w1, w2, le, p) in enumerate(B):
    ss = f'img/palack-{k}-be-560.webp {w1}w, img/palack-{k}-be-1100.webp {w2}w'
    pal.append(f'''        <li class="gin" style="--ar:{ar};--szin:{c};--i:{i}" data-gin="{i}">
          <button class="gin__palack" type="button" aria-pressed="false" aria-label="{n}">
            <img src="img/palack-{k}-be-560.webp" srcset="{ss}" sizes="(min-width: 901px) {round(720 * ar)}px, {round(380 * ar)}px" width="{w1}" height="560" alt="" loading="lazy" decoding="async">
          </button>
        </li>''')
GINS = '\n'.join(pal)

html = f'''<!doctype html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Shelby's Gin Bar, gin bár Sopronban a Várkerület 22. alatt</title>
<meta name="description" content="Gin bár a soproni Várkerület 22. boltíves pincéjében. 50 féle gin, tonikok és koktélok. Kedd–csütörtök 18:00–24:00, péntek–szombat 18:00–02:00.">
<meta name="robots" content="noindex, nofollow">
{fej}
<script>
(function(){{var h=document.documentElement,r='shelbys',L=["hu","de","en"],l=null;
try{{l=localStorage.getItem(r+'-lang')}}catch(e){{}}
if(!l||L.indexOf(l)<0){{var n=(navigator.languages||[navigator.language||'hu']).map(function(x){{return String(x).slice(0,2)}});l=n.filter(function(x){{return L.indexOf(x)>-1}})[0]||'en'}}
if(l!=='hu'){{h.classList.add('lang-pending');setTimeout(function(){{h.classList.remove('lang-pending')}},3000)}}
if(matchMedia('(prefers-reduced-motion: reduce)').matches)h.classList.add('no-anim')}})();
</script>
<link rel="preload" href="fonts/brygada-1918-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/schibsted-grotesk-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" as="image" href="img/hero-1400.webp" imagesrcset="img/hero-1400.webp 1400w, img/hero-2400.webp 2400w" imagesizes="100vw" media="(min-width: 701px)">
<link rel="preload" as="image" href="img/herom-900.webp" imagesrcset="img/herom-900.webp 900w, img/herom-1400.webp 1400w" imagesizes="100vw" media="(max-width: 700px)">
<link rel="stylesheet" href="css/kit.css?v=9">
<link rel="stylesheet" href="css/style.css?v=9">
</head>
<body>
<a class="skip" href="#tartalom" data-i18n="skip">Ugrás a tartalomra</a>
<div class="szemcse" aria-hidden="true"></div>

<header class="fejlec" data-fejlec>
  <a class="fejlec__logo" href="#top" aria-label="Shelby's Gin Bar, vissza az oldal tetejére" data-i18n-attr="aria-label:logoAria"><img src="img/logo-word.svg" width="3387" height="1710" alt=""></a>
  <button class="fejlec__gomb" type="button" data-menu-gomb aria-expanded="false" aria-controls="menu"><span data-i18n="menu">Menü</span></button>
  <nav class="fejlec__nav" id="menu" data-menu aria-label="Fő menü" data-i18n-attr="aria-label:menuAria">
    <a href="#ginek" data-i18n="n0">Ginek</a>
    <a href="#pince" data-i18n="n1">A pince</a>
    <a href="#itallap" data-i18n="n2">Itallap</a>
    <a href="#nyitva" data-i18n="n3">Nyitvatartás</a>
    <a class="fejlec__tel" href="tel:+36709053604">+36 70 905 3604</a>
  </nav>
  <div class="nyelv" role="group" aria-label="Nyelv / Sprache / Language">
    <button type="button" data-lang="hu" lang="hu" aria-pressed="true">HU</button>
    <button type="button" data-lang="de" lang="de" aria-pressed="false">DE</button>
    <button type="button" data-lang="en" lang="en" aria-pressed="false">EN</button>
  </div>
</header>

<main id="tartalom">
  <section class="hero" id="top" aria-labelledby="h1">
    <div class="hero__kep" data-hero>
      <picture>
        <source media="(max-width: 700px)" srcset="img/herom-900.webp 900w, img/herom-1400.webp 1400w" sizes="100vw" width="1400" height="1750">
        <img class="hero__alap" src="img/hero-1400.webp" srcset="img/hero-1400.webp 1400w, img/hero-2400.webp 2400w" sizes="100vw" width="2400" height="1350" fetchpriority="high" alt="A pult este: elöl a Shelby’s Gin Bar itallapja, egy Oude Genever palack és két metszett kristálypohár, mögöttük vörösen világító polcok" data-i18n-attr="alt:altHero">
      </picture>
      <picture class="hero__fenyek" aria-hidden="true">
        <source media="(max-width: 700px)" srcset="img/herom-feny-900.webp" width="900" height="1125">
        <img src="img/hero-feny-1400.webp" width="1400" height="788" alt="">
      </picture>
    </div>
    <div class="hero__logo" role="img" aria-label="Shelby's Gin Bar"><img src="img/logo-word.svg" width="3387" height="1710" alt=""><span class="csillogas" aria-hidden="true"></span></div>
    <div class="hero__also">
      <h1 class="hero__cim" id="h1" data-i18n="h1">Gin bár Sopronban, a Várkerület&nbsp;22. pincéjében</h1>
      <p class="hero__sor"><span class="most" data-most></span><a href="tel:+36709053604"><span data-i18n="foglal">Asztalfoglalás</span> +36 70 905 3604</a></p>
    </div>
  </section>

  <section class="ginek" id="ginek" aria-labelledby="ginekH" data-ginek>
    <div class="ginek__ragad">
      <div class="ginek__fej">
        <h2 id="ginekH" data-i18n="ginekH">Ötven féle gin</h2>
        <p data-i18n="ginekP">A pulton álló palackokban fényfüzér ég. Kattintással lekapcsolhatja őket.</p>
      </div>
      <div class="ginek__szin" aria-hidden="true"></div>
      <ol class="ginek__sor" data-ginsor>
{GINS}
      </ol>
      <div class="ginek__info" aria-live="polite">
        <p class="ginek__szam"><span data-ginszam>1</span> / 7</p>
        <p class="ginek__nev" data-ginnev>Gin Mare</p>
        <p class="ginek__le" data-ginle></p>
      </div>
    </div>
  </section>

  <section class="pince" id="pince" aria-labelledby="pinceH" data-pince>
    <div class="pince__ragad">
      <figure class="pince__kep is-be" data-pk="0"><img src="img/p-pult-1400.webp" srcset="img/p-pult-1400.webp 1400w, img/p-pult-2400.webp 2400w" sizes="100vw" width="2400" height="1350" loading="lazy" decoding="async" alt="A pult: mögötte vörösen világító polcok ginnel, fölötte lógó poharak, előtte a vörös fényű pultlap" data-i18n-attr="alt:altPult"></figure>
      <figure class="pince__kep" data-pk="1"><img src="img/p-polc-1400.webp" srcset="img/p-polc-1400.webp 1400w, img/p-polc-2400.webp 2400w" sizes="100vw" width="2400" height="1350" loading="lazy" decoding="async" alt="A vörösen világító hátsó polc, fölötte fejjel lefelé lógó talpas poharak" data-i18n-attr="alt:altPolc"></figure>
      <figure class="pince__kep" data-pk="2"><img src="img/p-fulke-1400.webp" srcset="img/p-fulke-1400.webp 1400w, img/p-fulke-2400.webp 2400w" sizes="100vw" width="2400" height="1350" loading="lazy" decoding="async" alt="Kőfülke a boltív alatt: talpas pohárban gin-tonik, mellette lámpás, mécsesek és egy fehér Amuerte palack" data-i18n-attr="alt:altFulke"></figure>
      <figure class="pince__kep" data-pk="3"><img src="img/p-gyertya-1400.webp" srcset="img/p-gyertya-1400.webp 1400w, img/p-gyertya-2400.webp 2400w" sizes="100vw" width="2400" height="1350" loading="lazy" decoding="async" alt="Gyertyatartó egy kőfülkében, előtte sorban Amuerte, Brockmans és Hendrick’s palackok" data-i18n-attr="alt:altGyertya"></figure>
      <figure class="pince__kep" data-pk="4"><img src="img/p-asztalok-1400.webp" srcset="img/p-asztalok-1400.webp 1400w, img/p-asztalok-2400.webp 2400w" sizes="100vw" width="2400" height="1350" loading="lazy" decoding="async" alt="Asztalok és fotelek a téglaboltozat alatt, fölöttük kovácsoltvas csillár" data-i18n-attr="alt:altAsztal"></figure>
      <div class="pince__szoveg">
        <h2 id="pinceH" data-i18n="pinceH">Lent a pincében</h2>
        <p data-i18n="pinceP">Az utcai ajtóból lépcső visz le a boltíves pincébe. A falak kőből és téglából vannak, a pult mögött vörös fény ég, a fülkékben gyertya és gin. Nyáron is hűvös marad.</p>
        <p class="pince__felirat" aria-live="polite" data-pfelirat></p>
      </div>
    </div>
  </section>

  <section class="itallap" id="itallap" aria-labelledby="itallapH">
    <div class="itallap__bal">
      <h2 id="itallapH" data-i18n="itallapH">Itallap</h2>
      <p data-i18n="itallapP">Az árak forintban, a bárban használt itallap szerint, és változhatnak. A többi ginről a pultnál kérdezzen.</p>
      <div class="itallap__kepek" aria-hidden="true">
        <img class="is-be" data-ik="0" src="img/i-gt-900.webp" width="900" height="1125" loading="lazy" decoding="async" alt="">
        <img data-ik="1" src="img/i-polc-900.webp" width="900" height="1125" loading="lazy" decoding="async" alt="">
        <img data-ik="2" src="img/i-koktel-900.webp" width="900" height="1125" loading="lazy" decoding="async" alt="">
        <img data-ik="3" src="img/i-pult-900.webp" width="900" height="1125" loading="lazy" decoding="async" alt="">
      </div>
    </div>
    <div class="itallap__lista" data-itallap></div>
  </section>

  <section class="velemeny" id="velemenyek" aria-labelledby="velH">
    <h2 class="sr" id="velH" data-i18n="velH">Vélemények</h2>
    <p class="velemeny__ert" data-i18n="velP">5,0 a Google-on, 211 értékelés alapján</p>
    <div class="velemeny__lista" data-idezetek>
      <blockquote class="idezet is-be"><p>„Minőségi ginek, közben minőségi zenék, kedves kiszolgálás. Mi kell még?”</p><footer>Blanka Zsófia</footer></blockquote>
      <blockquote class="idezet"><p>„Hozzáértő pultos, a tulaj egyszemélyben.”</p><footer>Zsolt Zolnay</footer></blockquote>
      <blockquote class="idezet"><p>„Egy nyári meleg estén tökéletes választásnak bizonyult a hűvös hely.”</p><footer>Kinga Wentzel</footer></blockquote>
    </div>
    <div class="velemeny__gombok" role="group" aria-label="Vélemények" data-i18n-attr="aria-label:velH" data-idezetgombok>
      <button type="button" aria-pressed="true">Blanka Zsófia</button>
      <button type="button" aria-pressed="false">Zsolt Zolnay</button>
      <button type="button" aria-pressed="false">Kinga Wentzel</button>
    </div>
  </section>

  <section class="nyitva" id="nyitva" aria-labelledby="nyitvaH">
    <h2 class="sr" id="nyitvaH" data-i18n="nyitvaH">Nyitvatartás és cím</h2>
    <p class="nyitva__ma" data-ma></p>
    <p class="nyitva__hatra" data-hatra></p>
    <div class="nyitva__racs">
      <figure class="nyitva__ajto"><img src="img/ajto-800.webp" srcset="img/ajto-800.webp 800w, img/ajto-1100.webp 1100w" sizes="(min-width: 901px) 30vw, 100vw" width="1100" height="1953" loading="lazy" decoding="async" alt="A bár bejárata este a Várkerületen: sötét faajtó, fölötte aranyszínű Shelby’s Gin Bar felirat" data-i18n-attr="alt:altAjto"></figure>
      <div class="nyitva__adat">
        <div data-nyitvatartas><table><caption class="sr" data-i18n="nyitvaCap">Nyitvatartás</caption><tbody></tbody></table>
        <ul class="kivetelek" data-kivetelek hidden></ul></div>
        <dl class="adat">
          <div><dt data-i18n="cimK">Cím</dt><dd>9400 Sopron, Várkerület 22.</dd></div>
          <div><dt data-i18n="telK">Telefon</dt><dd><a href="tel:+36709053604">+36 70 905 3604</a></dd></div>
          <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/shelbysginbar/" rel="noopener">@shelbysginbar</a></dd></div>
        </dl>
        <p class="nyitva__megj" data-i18n="ajtoP">Az ajtó a Várkerületről nyílik, a bár a lépcső alján van. A hétvégi ajánlatokat, például a Black Gin Weekendet, az Instagramon írjuk ki.</p>
        <p><a class="utvonal" href="https://www.google.com/maps/dir/?api=1&amp;destination=Shelby%27s%20Gin%20Bar%2C%209400%20Sopron%2C%20V%C3%A1rker%C3%BClet%2022." rel="noopener" data-utvonal data-i18n="utvonal">Útvonaltervezés</a></p>
        <div class="terkep" data-terkep="https://www.google.com/maps?q=Shelby%27s%20Gin%20Bar%2C%20Sopron%2C%20V%C3%A1rker%C3%BClet%2022&amp;output=embed">
          <p><span data-i18n="terkepP">A térkép a Google szolgáltatása, és csak kattintásra töltődik be.</span><br>
          <button type="button" data-cim="Térkép" data-i18n="terkepGo">Térkép betöltése</button></p>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="labresz">
  <div class="labresz__logo" role="img" aria-label="Shelby's Gin Bar"><img src="img/logo-word.svg" width="3387" height="1710" alt="" loading="lazy"><span class="csillogas" aria-hidden="true"></span></div>
  <p class="labresz__cim">9400 Sopron, Várkerület 22.<br><a href="tel:+36709053604">+36 70 905 3604</a></p>
  <p class="labresz__jogi"><a href="jogi.html#impresszum" data-i18n="ftImp">Impresszum</a> <a href="jogi.html#adatkezeles" data-i18n="ftPriv">Adatkezelés</a> <a href="jogi.html#sutik" data-i18n="ftCook">Sütik</a></p>
  <p class="labresz__kicsi"><span data-i18n="ftFoto">A fotók a bár Instagram- és Facebook-oldaláról, illetve vendégek Google-feltöltéseiből valók, színkorrigálva.</span> <span data-i18n="ft18">18 éven aluliakat alkohollal nem szolgálunk ki.</span> <!-- keszito --><!-- /keszito --></p>
</footer>

<script src="js/oldal.js"></script>
<script src="js/szovegek.js?v=9"></script>
<script src="js/vendor/gsap.min.js" defer></script>
<script src="js/vendor/ScrollTrigger.min.js" defer></script>
<script src="js/vendor/lenis.min.js" defer></script>
<script src="js/kit.js?v=9" defer></script>
<script src="js/main.js?v=9" defer></script>
</body>
</html>
'''
(R / 'index.html').write_text(html)
print('ok', len(html))
