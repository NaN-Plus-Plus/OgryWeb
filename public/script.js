const $ = selector => document.querySelector(selector);

const track = $('#track');
const wipe = $('#wipe');
const sides = { l: $('#sideL'), r: $('#sideR') };

let cur = null;
let side = null;
let busy = false;

function sweep(cls) {
  wipe.className = 'wipe';
  void wipe.offsetWidth;
  wipe.classList.add(cls);
}

function openPage(id, s) {
  if (busy) return;
  busy = true;
  cur = id;
  side = s;

  document.querySelectorAll('.page').forEach(page => {
    page.hidden = page.id !== id;
  });

  const panel = sides[s];
  panel.querySelector('.ptitle').textContent = $('#' + id).dataset.title;
  panel.scrollTop = 0;

  panel.inert = false;
  $('#home').inert = true;

  sweep(s === 'r' ? 'goR' : 'goL');
  track.className = 'track ' + s;

  setTimeout(() => {
    panel.querySelector('.back').focus();
    busy = false;
  }, 700);
}

function goBack() {
  if (busy || !side) return;
  busy = true;

  const s = side;
  sweep(s === 'r' ? 'goL' : 'goR');
  track.className = 'track';
  $('#home').inert = false;

  setTimeout(() => {
    sides[s].inert = true;
    $('[data-open="' + cur + '"]').focus();
    side = null;
    busy = false;
  }, 700);
}

document.querySelectorAll('[data-open]').forEach(button => {
  button.onclick = () => openPage(button.dataset.open, button.dataset.side);
});

document.querySelectorAll('[data-back]').forEach(button => {
  button.onclick = goBack;
});

const lightbox = $('#lightbox');
const lbImg = $('#lbImg');
let lbIndex = 0;
let lbOpener = null;

function showPhoto(i) {
  const n = galleryFiles.length;
  lbIndex = (i + n) % n;
  const shot = galleryFiles[lbIndex];
  lbImg.src = 'img/photos/gallery/' + encodeURIComponent(shot.date) + '/' + encodeURIComponent(shot.file);
}

function openLightbox(i, opener) {
  lbOpener = opener;
  showPhoto(i);
  lightbox.hidden = false;
  $('#lbClose').focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lbImg.removeAttribute('src');
  if (lbOpener) lbOpener.focus();
}

addEventListener('keydown', e => {
  if (!lightbox.hidden) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPhoto(lbIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(lbIndex + 1);
    return;
  }
  if (e.key === 'Escape') goBack();
});

$('#lbClose').onclick = closeLightbox;
$('#lbPrev').onclick = () => showPhoto(lbIndex - 1);
$('#lbNext').onclick = () => showPhoto(lbIndex + 1);
lightbox.onclick = e => {
  if (e.target === lightbox) closeLightbox();
};

const days = [
  //{
    //label: "08.01",
    //slots: [
      //["-", "TBA", "-", "-", 0, "-"],
    //]
  //},
  {
    label: "04.12",
    slots: [
      ["16:30", "Zbuduj swój czołg!", "NaN++", "2.53", 1, "Warsztaty"],
      ["17:00", "Gry w edukacji, edukacja w grach - czyli jak oszukać nasze mózgi.", "Kajetan Sterna", "1.47", 2, "Prelekcja"],
      ["17:35", "Skąd się tu wziął ten wampir? Jak ewoluowały gry RPG.", "Daniel Okoniewski", "1.47", 2, "Prelekcja"],
      ["18:30", "Od Polan do Blacktail. Słowiańszczyzna w grach wideo przed i po Wiedźminie.", "Jagoda Kościelniak", "1.47", 2, "Prelekcja"],
      ["18:30", "Pracownia artystyczna Boo!", "NaN++", "2.53", 1, "Warsztaty"],
      ["19:05", "Why we should all make remakes.", "Alex Polin", "1.47", 4, "Prelekcja"],
      ["20:15", "Jak zmieniły się gry jako medium?", "Jakub Szczęsny", "1.47", 0, "Panel dyskusyjny"]
    ]
  },
  {
    label: "06.11",
    slots: [
      ["13:00", "Rozpoczęcie wydarzenia i otwarcie wystawy Komunikacja Niewerbalna w Grach.", "", "Hol", 0, ""],
      ["13:15", "Realia historyczne w grach bitewnych.", "Maciej Król", "1.43", 2, "Prelekcja"],
      ["14:00", "Polska edycja Bolt Action.", "Maciej Król", "1.43", 2, "Prelekcja"],
      ["15:30", "The history of Lingo.", "Brenton Wildes", "1.43", 3, "Spotkanie z auotrem"],
      //["16:00", "TBA", "", "1.43", 0, ""],
      ["17:20", "Gry niezależne językowo - Czy to się opłaca?", "Paulina Michałowska", "1.43", 1, "Prelekcja"],
      ["18:00", "Groza, która nie krzyczy. O pisaniu horroru przez milczenie.", "Aleks Boniewski", "1.43", 2, "Prelekcja"],
      ["18:40", "Warsztat tłumacza a rosnąca rola AI - czy jest się czego bać?", "Jan Marcinkowski", "1.43", 3, "Prelekcja"],
      ["19:20", "Czy przestanie się wydawać gry po polsku?", "Paulina Michałowska, Aleks Boniewski, Jan Marcinkowski", "1.43", 0, "Panel dyskusyjny"],
      ["20:00", "Zakończenie wydarzenia.", "", "1.43", 0, ""]
    ]
  }
];

const speakers = [
  ["Jan Marcinkowski", "Warsztat tłumacza a rosnąca rola AI - czy jest się czego bać?", "Absolwent Filologii Angielskiej UG, wieloletni tłumacz gier wideo i planszowych z doświadczeniem w tłumaczeniach oprogramowania oraz list dialogowych dla filmów i seriali, współautor książki o analizie w grywalizacji pt. 'Przywilej Korzyści'. Doświadczony kierownik zespołu obsługi klienta w dużej polskiej firmie IT - GetResponse, która świadczy usługi ułatwiające firmom prowadzenie działalności. Zwolennik idei, że słowa naprawdę mają znaczenie.", "img/photos/prelegenci/JM.png"],
  ["Paulina Michałowska", "Gry niezależne językowo - Czy to się opłaca?", "Head of Creative w Winning Moves | Projektantka gier & Wykładowczyni. Od niemal dekady związana z branżą gier planszowych i zabawek. Jako Head of Creative w Winning Moves odpowiada za development gier planszowych, karcianych i puzzli – od konceptu po produkcję. Od 9 lat współpracuje z Sirius Game Studio. Na Uniwersytecie Gdańskim uczy pierwszych kroków w projektowaniu gier oraz zarządzania projektami kreatywnymi. Współautorka innowacji edukacyjnych. Prywatnie fanka gier fabularnych, budowania scenografii i tabelek w Excelu.", "img/photos/prelegenci/PM.png", "O prelegentce"],
  ["Aleks Boniewski", "Groza, która nie krzyczy. O pisaniu horroru przez milczenie.", "Narrative Designer w Triphobia Studio. Składa świat Nightmare Loop w spójną opowieść i pilnuje kontaktu z graczami. Fan grozy, która nie krzyczy: tylko przestawia meble, kiedy nie patrzysz.", "img/photos/prelegenci/AB.png"],
  ["Maciej Król", "Realia historyczne w grach bitewnych.", "Doświadczony specjalista i weteran branży gier oraz rekonstrukcji historycznej. Z rynkiem gier wargamingowych i bitewnych związany jest od ponad 25 lat, a swoją pasję od ponad dwóch dekad rozwija również w obszarze rekonstrukcji historycznej.", "img/photos/prelegenci/MK.png"],
  ["Brenton Wildes", "The history of Lingo.", "Brenton Wildes has been a fan of games and puzzles since he was a young child. Creator of Lingo, Lingo 2, and the upcoming title Commune, his games explore the weirdness of language from within a giant puzzle box. Brenton holds a Master's degree in Computer Science. A former educator, he has worked as a software developer for the past decade. He is from Florida, USA, where he lives with his wife and three kids.", "img/photos/prelegenci/BW.png"],
];

const januarySpeakers = [
  ["Mateusz Witczak", "Jak NIE promować gry w mediach!", "Filip „chrzuszczu” Chrzuszcz & Mateusz Witczak napiętnują kiepskie prasówki (by następnie wyłożyć, jak napisać dobrą informację prasową) i pochylą się nad PR-owymi fakapami (radząc, jak sobie z nimi radzić). Ponadto nasi goście wyciągną wnioski z komunikacyjnych błędów studiów/wydawców/marek, a także podpowiedzą, jak zainteresować grą media.", "img/photos/prelegenci/MW.png"],
  ["Krzysztof M. Maj", "Interfejsy w grach i problemy z nimi", "Groznawca, tutor akademicki i wykładowca na Wydziale Humanistycznym AGH, gdzie spełnia swe odwieczne fanowskie marzenie o zajmowaniu się zawodowo fantastyką i grami wideo; autor dwóch książek o teorii fantastyki, Allotopie (2015) oraz Światotwórstwo w fantastyce (2019); vloguje o grach, fantastyce i kulturze na YouTubie.", "img/photos/prelegenci/KM.png"]
];

const upcomingSpeakers = [
  ["Alex Polin", "Why we should all make remakes.", "Academic Teacher at PJATK. 10 years of experience as QA analyst + 5 years in Game Dev as a designer, manager and producer working on Mobile, VR and PC titles. Ex. Head of Studio at Chronospace. Currently an Academic Teacher at PJATK Gdansk and a lecturer at the University of Gdansk, teaching Game Design and Management subjects.", "img/photos/prelegenci/AP.png"],
  ["NaN++", "Warsztaty z game dev'u i pixel art'a.", "Koło naukowe NaN++ to grupa miłośników game dev'u i wszystkiego, co się z nim wiąże. Dzielimy się swoją wiedzą z innymi, ucząc się od siebie nawzajem.", "img/photos/prelegenci/NaN.png", "O prelegentach", "logo"],
  ["Kajetan Sterna", "Gry w edukacji, edukacja w grach - czyli jak oszukać nasze mózgi.", "Student prawa, pasjonat historii, twórca gier i entuzjasta wszystkiego co pozwala spędzić kilka godzin nad mapą. Od kilku lat projektuje gry z pogranicza ekonomii, polityki, strategii. Od roku działa w fundacji Patrz Szerzej, gdzie zajmuje się praktycznym wykorzystaniem gier w edukacji obywatelskiej.", "img/photos/prelegenci/KS.png"],
  ["Jagoda Kościelniak", "Od Polan do Blacktail. Słowiańszczyzna w grach wideo przed i po Wiedźminie.", "Adiunktka w Katedrze Badania Gier i Kultury Cyfrowej na UKW w Bydgoszczy, gdzie prowadzi zajęcia m.in. z kontekstów kulturowych i warstwy artystycznej w grach. Z wykształcenia slawistka, w związku z czym jej zainteresowania badawcze to głównie reprezentacje szeroko pojętej słowiańszczyzny w grach, zarówno tej dawnej jak i współczesnej.", "img/photos/prelegenci/JK.png", "O prelegentce"],
  ["Daniel Okoniewski", "Skąd się tu wziął ten wampir? Jak ewoluowały gry RPG.", "Daniel Okoniewski (aka Gumal) – na co dzień SysAdmin na Uniwersytecie Gdańskim i Mistrz Gry w grupie Niecne RPGi. W gry fabularne gra dłużej, niż niektórzy studenci żyją. Lubi pisać własne scenariusze, a od niedawna jeden z nich – do systemu RŌNIN – można pobrać za darmo na stronie wydawnictwa Rare Printed Gear.", "img/photos/prelegenci/DO.png"]
];

const videos = ["lzXG66lbkNY", "sQzgBVcPmgk", "doXLUi9ny9c", "FwPWfjlZZL8", "nf_5_DsWv0E"];
const videosPast = ["5G2CMJgIJUo", "YZ3wKkFoabU", "qWD0X0DuIT4", "VOkKmd9ABPY", "h62e5VwTsfE", "dzUlAjlZwtM"];

const embed = id => `<iframe src="https://www.youtube.com/embed/${id}" title="YouTube video player" frameborder="0" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;

const tile = text => `<div class="ph">${text}</div>`;

const meta = (who, n) => (who || n) ? `
  <div class="meta">
    ${who ? `<span class="by">${who}</span>` : ''}
    ${who && n ? '<span class="bar-sep" aria-hidden="true">|</span>' : ''}
    ${n ? `<span class="lvl" role="img" aria-label="Trudność: ${n} z 5">
      <span class="lbl">trudność:</span>
      ${[1, 2, 3, 4, 5].map(i => `<span class="d${i <= n ? ' on' : ''}"></span>`).join('')}
    </span>` : ''}
  </div>` : '';

function day(i) {
  const tabs = $('#tabs');
  tabs.innerHTML = days.map((d, j) => `<button type="button" role="tab" class="day-label${j === i ? ' on' : ''}" aria-selected="${j === i}" data-day="${j}">${d.label}</button>`).join('');
  tabs.querySelectorAll('button').forEach(b => {
    b.onclick = () => day(+b.dataset.day);
  });

  $('#slots').innerHTML = days[i].slots.map(s => {
    const chips = [
      s[5] ? `<span class="chip kind">${s[5]}</span>` : '',
      s[2] ? `<span class="chip by">${s[2]}</span>` : '',
      s[4] ? `<span class="chip lvl" role="img" aria-label="Trudność: ${s[4]} z 5">
        Trudność
        ${[1, 2, 3, 4, 5].map(j => `<span class="d${j <= s[4] ? ' on' : ''}"></span>`).join('')}
      </span>` : ''
    ].filter(Boolean).join('');

    return `
      <div class="slot">
        <time class="mono">${s[0]}</time>
        <div>
          <h4>${s[1]}</h4>
          ${chips ? `<div class="meta">${chips}</div>` : ''}
        </div>
        ${s[3] ? `<span class="tag">${s[3]}</span>` : ''}
      </div>
    `;
  }).join('');
}

day(0);

function buildCards(list, offset = 0) {
  return list.map((s, i) => {
    const card = document.createElement('article');
    card.className = 'card v' + ((i + offset) % 3) + (s[5] ? ' ' + s[5] : '');
    card.innerHTML = `
      <div class="avatar" aria-hidden="true">${s[3] ? `<img src="${s[3]}" alt="" onerror="this.replaceWith('${s[0][0]}')">` : s[0][0]}</div>
      <div class="b">
        <h4>${s[0]}</h4>
        <p class="role mono">${s[1]}</p>
        <button type="button" aria-expanded="false">${s[4] || 'O prelegencie'}</button>
        <p class="bio">${s[2]}</p>
      </div>
    `;

    card.querySelector('button').onclick = e => {
      const isOpen = card.classList.toggle('open');
      e.currentTarget.setAttribute('aria-expanded', isOpen);
    };

    return card;
  });
}

function masonry(container, cards) {
  let colCount = 0;

  function layout() {
    const w = container.clientWidth;
    if (!w) return;
    const n = Math.max(1, Math.floor((w + 18) / 238));
    if (n === colCount) return;
    colCount = n;
    container.innerHTML = '';
    const cols = Array.from({ length: n }, () => {
      const col = document.createElement('div');
      col.className = 'col';
      container.appendChild(col);
      return col;
    });
    cards.forEach((card, i) => cols[i % n].appendChild(card));
  }

  new ResizeObserver(layout).observe(container);
  layout();
}

masonry($('#peopleJan'), buildCards(januarySpeakers));
masonry($('#people'), buildCards(upcomingSpeakers));
masonry($('#peoplePast'), buildCards(speakers));

const galleryData = window.GALLERY || {};

const photo = (date, file) => `<button type="button" class="pic"><img src="img/photos/gallery/${encodeURIComponent(date)}/${encodeURIComponent(file)}" alt="" loading="lazy" decoding="async"></button>`;

const galleryDates = Object.keys(galleryData);
const galleryFiles = galleryDates.flatMap(date => galleryData[date].map(file => ({ date, file })));

function fillGrid(id, date) {
  const files = galleryData[date] || [];
  $(id).innerHTML = files.length
    ? files.map(file => photo(date, file)).join('')
    : ["", "", "", "", "", "", "", "", ""].map(tile).join('');
}

fillGrid('#ggrid', "04.12");
fillGrid('#ggridPast', "06.11");

document.querySelectorAll('#gallery .pic').forEach((button, i) => {
  button.onclick = () => openLightbox(i, button);
});

$('#arch').innerHTML = `<div class="vids">${videos.map(embed).join('')}</div><div class="past-sep" role="separator"><span class="mono">06.11</span></div><div class="vids">${videosPast.map(embed).join('')}</div>`;