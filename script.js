/* =====================================================================
   POPOVA ŠUMA — script.js
   ---------------------------------------------------------------------
   KAKO SE MENJA SAJT:
   Sav sadržaj (tekstovi, radno vreme, jelovnik, galerija, recenzije,
   kontakt) nalazi se u objektu SITE odmah ispod. Menjaj SAMO SITE.
   Funkcije ispod njega same ispisuju stranicu, i HTML ne treba dirati.

   - Sve što treba proveriti sa vlasnikom označeno je sa  // PROVERITI:
   - Prazan string ("") znači "nema podatka": taj deo se ne prikazuje.
   - Slike idu u folder images/. Ako fajl ne postoji, umesto polomljene
     slike prikazuje se elegantan placeholder.
   ===================================================================== */

const SITE = {
  name: "Popova Šuma",
  shortName: "Popova Šuma",
  kicker: "Kafana · Stanovo, Kragujevac",

  // PROVERITI: ton i tvrdnju slogana (može i blaže: "Dimljena vešalica zbog koje se dolazi iznova")
  tagline: "Dimljena vešalica po kojoj se Stanovo pamti",
  heroIntro:
    "Tradicionalna šumadijska kafana sa roštiljem. Obilne porcije, umerene cene i jelo zbog kog gosti dolaze iznova.",

  phone: {
    display: "034 202 996",
    tel: "+38134202996",          // koristi se za link "tel:"
    international: "+381 34 202996",
  },

  address: {
    // PROVERITI: kućni broj (66) i poštanski broj. Google: 34104 bez broja; planplus.rs: br. 66, 34113.
    street: "Kraljevačkog bataljona 66",
    area: "Stanovo (Grošnica)",
    city: "Kragujevac",
    postalCode: "34113",
    country: "RS",
    short: "Kraljevačkog bataljona 66, Kragujevac",
  },

  geo: { lat: 43.9946117, lng: 20.8740299 },

  links: {
    // Navigacija ide na lokal po imenu + Google oznaci mesta (Place ID), a ne po koordinatama,
    // jer su koordinate znale da završe na susednom objektu (apoteka).
    // PROVERITI: da li navigacija otvara baš Popovu Šumu. Ako ne, zalepiti ovde "Podeli" link lokala sa Google Maps.
    directions: "https://www.google.com/maps/dir/?api=1&destination=Popova%20%C5%A0uma%20Kafana%2C%20Kraljeva%C4%8Dkog%20bataljona%2066%2C%20Kragujevac&destination_place_id=ChIJb3IFBwAhV0cR201O6TjvKyk",
    googleReviews: "https://www.google.com/maps/place/?q=place_id:ChIJb3IFBwAhV0cR201O6TjvKyk",
    mapEmbed: "https://www.google.com/maps?q=Popova%20%C5%A0uma%20Kafana%2C%20Kraljeva%C4%8Dkog%20bataljona%2066%2C%20Kragujevac&z=16&output=embed",
    // Nisu pronađeni. Kad se popune, ikonice se same pojave u podnožju.
    website: "",   // PROVERITI: zvanični sajt
    facebook: "",  // PROVERITI: Facebook stranica
    instagram: "", // PROVERITI: Instagram profil
  },

  // PROVERITI: broj recenzija se menja (stanje: ~120 na Google-u, 4,8 ★)
  rating: {
    value: 4.8,
    display: "4,8",
    count: 120,
    countLabel: "120+ recenzija",
    source: "Google",
  },

  // Iz Google profila. Ne upisuj cene pojedinačnih jela ovde.
  priceRange: {
    text: "Oko 1.000–3.000 RSD po osobi",
    schema: "1000-3000 RSD",
  },

  /* ---------------- RADNO VREME ----------------
     Redosled: ponedeljak (0) ... nedelja (6). Vreme u formatu "HH:MM".
     Za neradni dan: closed: true.
     PROVERITI: izvori se razilaze. Google: pon–sub 8:30–22:00, nedelja zatvoreno.
     Starija stranica (kudanaklopu.com): pon–sub 7:00–23:00, nedelja 13:00–21:00.
     Napomena: ako se ikad zatvara posle ponoći, logika "otvoreno sada" mora da se proširi. */
  timeZone: "Europe/Belgrade",
  hours: [
    { day: "Ponedeljak", short: "Pon", acc: "ponedeljak", schema: "Monday",    open: "08:30", close: "22:00" },
    { day: "Utorak",     short: "Uto", acc: "utorak",     schema: "Tuesday",   open: "08:30", close: "22:00" },
    { day: "Sreda",      short: "Sre", acc: "sredu",      schema: "Wednesday", open: "08:30", close: "22:00" },
    { day: "Četvrtak",   short: "Čet", acc: "četvrtak",   schema: "Thursday",  open: "08:30", close: "22:00" },
    { day: "Petak",      short: "Pet", acc: "petak",      schema: "Friday",    open: "08:30", close: "22:00" },
    { day: "Subota",     short: "Sub", acc: "subotu",     schema: "Saturday",  open: "08:30", close: "22:00" },
    { day: "Nedelja",    short: "Ned", acc: "nedelju",    schema: "Sunday",    closed: true },
  ],

  nav: [
    { id: "o-nama", label: "O nama" },
    { id: "specijalitet", label: "Specijalitet" },
    { id: "jelovnik", label: "Jelovnik" },
    { id: "galerija", label: "Galerija" },
    { id: "utisci", label: "Utisci" },
    { id: "kontakt", label: "Kontakt" },
  ],

  /* ---------------- HERO ---------------- */
  hero: {
    image: "images/hero.jpg", // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
    imageAlt: "Tanjir sa debelim, sjajnim komadima dimljenog mesa sa roštilja",
    badge: "Specijalitet kuće: dimljena vešalica",
  },

  /* ---------------- O NAMA ----------------
     Bez izmišljene istorije: nemamo godinu osnivanja ni ime vlasnika. */
  about: {
    kicker: "O nama",
    title: "Kafana kakva se pamti",
    paragraphs: [
      "Popova Šuma je kafana u Stanovu u Kragujevcu, poznata po roštilju i dimljenoj vešalici. Prostor je jednostavan, uz narodnu muziku u pozadini.",
      "Gosti je hvale pre svega zbog dimljene vešalice. Uz nju služimo seosko meso i kobasice, uz lepinju, pomfrit i salate. Jelovnik je kratak, a ono što stigne na sto spremljeno je kako treba.",
      "Porcije su obilne, cene umerene, a usluga brza i ljubazna. Rezervacija obično nije potrebna, a parking je besplatan i ima ga dovoljno.",
    ],
    highlights: [
      { icon: "flame", title: "Dimljena vešalica", text: "Jelo po kome nas znaju" },
      { icon: "utensils", title: "Obilne porcije", text: "Niko ne ostaje gladan" },
      { icon: "wallet", title: "Umerene cene", text: "Oko 1.000–3.000 RSD po osobi" },
      { icon: "parking", title: "Besplatan parking", text: "Mnogo mesta, i na ulici" },
    ],
  },

  /* ---------------- SPECIJALITET ----------------
     show: false sakriva stavku dok je vlasnik ne potvrdi. */
  specialties: {
    kicker: "Specijalitet",
    title: "Iz dima, sa žara",
    featured: {
      name: "Dimljena vešalica",
      label: "Specijalitet kuće",
      // PROVERITI: način pripreme (dimljenje/pečenje) i šta ide uz porciju
      desc: "Jelo po kome se Popova Šuma pamti. Debeli, sočni komadi dimljene vešalice sa roštilja, uz lepinju, pomfrit i salatu. Gosti kažu da je nigde ne spremaju ovako.",
      image: "images/vesalica-2.jpg", // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      imageAlt: "Dimljena vešalica na belom tanjiru, uz salate i lepinju na drvenom stolu",
    },
    others: [
      // PROVERITI: opis seoskog mesa (gost navodi da je dimljeno; dok se ne potvrdi, piše samo "sa roštilja")
      { name: "Seosko meso", icon: "flame", desc: "Seosko meso sa roštilja.", show: true },
      // PROVERITI: vrsta kobasica
      { name: "Kobasice", icon: "flame", desc: "Kobasice sa roštilja.", show: true },
      // PROVERITI: da li je "Slonovo uho" stalno na meniju. Ako jeste, promeni show u true.
      { name: "Slonovo uho", icon: "utensils", desc: "Velika pohovana šnicla, za ozbiljnu glad.", show: false },
    ],
  },

  /* ---------------- JELOVNIK ----------------
     PROVERITI: vlasnik treba da pošalje pravi jelovnik sa cenama!
     Polja: name, desc, price (npr. "1.300 RSD"), show (true/false).
     Ako je cena prazna, prikazuje se samo naziv jela (bez cene). Ne izmišljati jela ni cene. */
  menu: {
    kicker: "Jelovnik",
    title: "Kratko, jasno i dobro",
    intro: "Ne nudimo dugačak jelovnik. Dolazi se zbog mesa iz dima, a uz njega idu hleb, prilozi i salata.",
    note: "Za cene i dnevnu ponudu pozovite nas.",
    categories: [
      {
        title: "Sa roštilja",
        items: [
          { name: "Dimljena vešalica", desc: "Specijalitet kuće", price: "", show: true },
          { name: "Seosko meso", desc: "Sa roštilja", price: "", show: true },               // PROVERITI: da li je dimljeno
          { name: "Kobasice", desc: "Sa roštilja", price: "", show: true },                  // PROVERITI: vrsta kobasica
          { name: "Slonovo uho", desc: "Velika pohovana šnicla", price: "", show: false },  // PROVERITI: potvrda
        ],
      },
      {
        title: "Hleb i prilozi",
        items: [
          { name: "Lepinja / pogača", desc: "Uz meso", price: "", show: true },
          { name: "Pomfrit", desc: "", price: "", show: true },
        ],
      },
      {
        title: "Salate",
        items: [
          // PROVERITI: koje još salate se služe (na fotografijama gostiju vidi se i šopska)
          { name: "Kupus salata", desc: "", price: "", show: true },
        ],
      },
    ],
  },

  /* ---------------- GALERIJA ----------------
     Prva stavka sa feature: true je velika. Ako fajl ne postoji, prikazuje se placeholder.
     PROVERITI: sve trenutne fotografije su od gostiju (sa Google Maps) i male su rezolucije.
     Zameniti ih fotografijama vlasnika istog naziva (preporuka: min. 1200 px širine). */
  gallery: {
    kicker: "Galerija",
    title: "Za stolom kod nas",
    items: [
      // wide: true = široka slika (zauzima dve kolone). pos = isečak slike (npr. "35% 50%").
      { src: "images/vesalica-1.jpg", alt: "Dimljena vešalica izbliza, sjajna zapečena korica", feature: true }, // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/prilozi-1.jpg", alt: "Ukiseljeno povrće (karfiol, šargarepa i paprike) i činije salate na stolu" }, // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/vesalica-5.jpg", alt: "Tri komada dimljene vešalice na tanjiru uz flašu kole" }, // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/hrana-1.jpg", alt: "Postavljen sto: vešalica, pomfrit, kupus salata, lepinja u korpi i kola", wide: true }, // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/vesalica-presek.jpg", alt: "Presek dimljene vešalice, sočno meso iznutra" }, // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/vesalica-3.jpg", alt: "Tri komada vešalice na tanjiru, pored činije pomfrita i salate" }, // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/salata.jpg", alt: "Salata od paradajza i krastavca sa rendanim sirom", wide: true }, // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
    ],
  },

  /* ---------------- UTISCI GOSTIJU ----------------
     Ovo su SAŽECI recenzija sopstvenim rečima, a ne doslovni citati.
    Bez imena gostiju: kartice su kratki anonimni sažeci (label = uz koju priliku, npr. "Ručak").
     PROVERITI: vlasnik treba da potvrdi da se sažeci mogu prikazati. */
  reviews: {
    kicker: "Utisci gostiju",
    title: "Šta kažu oni koji su probali",
    themesTitle: "Gosti najčešće hvale",
    themes: ["Dimljenu vešalicu", "Obilne porcije", "Umerene cene", "Brzu i ljubaznu uslugu", "Besplatan parking", "Bez čekanja na sto"],
    items: [
      { meta: "Ručak", text: "Sveža i sočna dimljena vešalica, bogata porcija sa dve salate i lepinjom, ljubazna konobarica i čist prostor." },
      { meta: "", text: "Za nešto sasvim drugačije, ovo je pravo mesto, jer vešalicu ovako niko drugi ne sprema. Cene su umerene." },
      { meta: "Ručak", text: "Najbolja dimljena vešalica u Šumadiji, po mišljenju gosta. Uz nju i seosko meso i kobasice, a cene razumne." },
      { meta: "Večera", text: "Usluga, hrana i atmosfera za čistu desetku. Cene odlične, a gost planira da se vrati." },
    ],
    source: "Iz Google recenzija",
    note: "Sažeci Google recenzija gostiju, prepričani bez imena.",
  },

  /* ---------------- INFORMACIJE ---------------- */
  info: {
    kicker: "Kontakt i dolazak",
    title: "Svratite kod nas",
    facts: [
      { icon: "parking", title: "Parking", text: "Besplatan, mnogo mesta na parkingu i uz ulicu." },
      // PROVERITI: da li primaju rezervacije za veća društva
      { icon: "calendar", title: "Rezervacije", text: "Nisu obavezne. Za veća društva pozovite unapred." },
      { icon: "wallet", title: "Cene", text: "Oko 1.000–3.000 RSD po osobi." },
    ],
    // PROVERITI: dostava/pakovanje za poneti, plaćanje karticama, bašta, proslave. Nije potvrđeno, pa se ne prikazuje.
  },

  // aggregateRating u JSON-LD šemi.
  // PROVERITI: ocena i broj recenzija. Napomena: Google uglavnom ne prikazuje zvezdice
  // za ocene koje lokal sam navodi o sebi, ali podatak ne škodi ako je tačan.
  schema: {
    includeRating: true,
    cuisine: "Srpska kuhinja",
  },
};

/* =====================================================================
   ISPOD OVE LINIJE JE LOGIKA. Za izmenu sadržaja ne treba je dirati.
   ===================================================================== */

/* ---------- Pomoćne funkcije ---------- */
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const fmtTime = (hhmm) => { const [h, m] = hhmm.split(":"); return `${Number(h)}:${m}`; }; // "08:30" -> "8:30"
const hoursText = (d) => (d.closed ? "Zatvoreno" : `${fmtTime(d.open)}–${fmtTime(d.close)}`);

/* ---------- Ikonice (inline SVG, bez spoljnih biblioteka) ---------- */
const ICONS = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  nav: '<path d="M3 11l19-9-9 19-2-8-8-2z"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  star: '<path fill="currentColor" stroke="none" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
  wallet: '<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M16 15h2"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  bus: '<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 21v-4M16 21v-4"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',
  car: '<path d="M3 13l2-5a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 8l2 5v4h-2M3 13v4h2M3 13h18M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>',
  left: '<path d="M15 18l-6-6 6-6"/>',
  right: '<path d="M9 18l6-6-6-6"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
};
const icon = (name, cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;

const stars = (n = 5) => `<span class="stars" aria-hidden="true">${icon("star").repeat(n)}</span>`;

const sectionHead = (kicker, title, id, extra = "") => `
  <header class="section-head reveal">
    <p class="kicker">${esc(kicker)}</p>
    <h2 id="${id}-title">${esc(title)}</h2>
    ${extra}
  </header>`;

/* Slika sa placeholder-om: ako fajl ne postoji (onerror), prikazuje se placeholder. */
const imgBox = (src, alt, cls = "", eager = false, pos = "") => `
  <div class="img-box ${cls} ${src ? "" : "is-missing"}" data-img>
    ${src ? `<img src="${esc(src)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high" ' : 'loading="lazy" '}decoding="async" ${pos ? `style="object-position:${esc(pos)}"` : ""} onerror="this.parentNode.classList.add('is-missing')">` : ""}
    <div class="ph" aria-hidden="true">${icon("camera")}<span>Fotografija uskoro</span></div>
  </div>`;

/* ---------- Radno vreme: "otvoreno sada" po beogradskom vremenu ---------- */
function belgradeNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const dayIndex = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 }[get("weekday")];
  return { day: dayIndex, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function getStatus() {
  const { day, minutes } = belgradeNow();
  const today = SITE.hours[day];
  if (!today.closed && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
    return { open: true, label: "Otvoreno sada", detail: `zatvara se u ${fmtTime(today.close)}`, day };
  }
  if (!today.closed && minutes < toMin(today.open)) {
    return { open: false, label: "Zatvoreno", detail: `otvara se danas u ${fmtTime(today.open)}`, day };
  }
  for (let i = 1; i <= 7; i++) {
    const next = SITE.hours[(day + i) % 7];
    if (!next.closed) {
      const when = i === 1 ? "sutra" : `u ${next.acc}`;
      return { open: false, label: "Zatvoreno", detail: `otvara se ${when} u ${fmtTime(next.open)}`, day };
    }
  }
  return { open: false, label: "Zatvoreno", detail: "", day };
}

const statusHTML = () =>
  `<p class="status" data-status role="status"><span class="status__dot" aria-hidden="true"></span><strong class="status__label"></strong> <span class="status__detail"></span></p>`;

function updateStatus() {
  const s = getStatus();
  $$("[data-status]").forEach((el) => {
    el.classList.toggle("is-open", s.open);
    $(".status__label", el).textContent = s.label;
    $(".status__detail", el).textContent = s.detail ? `· ${s.detail}` : "";
  });
  $$("[data-hours-row]").forEach((row) => {
    const isToday = Number(row.dataset.hoursRow) === s.day;
    row.classList.toggle("is-today", isToday);
    if (isToday) row.setAttribute("aria-current", "date"); else row.removeAttribute("aria-current");
  });
}

/* Sažeto radno vreme za podnožje: "Pon–Sub 8:30–22:00 · Ned zatvoreno" */
function compactHours() {
  const groups = [];
  SITE.hours.forEach((d) => {
    const t = hoursText(d);
    const last = groups[groups.length - 1];
    if (last && last.text === t) last.to = d; else groups.push({ from: d, to: d, text: t });
  });
  return groups.map((g) => `${g.from.short}${g.from !== g.to ? "–" + g.to.short : ""} ${g.text.toLowerCase()}`);
}

/* =====================================================================
   ISPISIVANJE SEKCIJA
   ===================================================================== */
function renderHeader() {
  $("[data-render='logo']").innerHTML = `
    <span class="logo__mark" aria-hidden="true">${icon("flame")}</span>
    <span class="logo__text"><span class="logo__name">${esc(SITE.shortName)}</span><span class="logo__sub">${esc(SITE.address.city)}</span></span>`;
  $("[data-render='logo']").setAttribute("aria-label", `${SITE.name}, na vrh stranice`);
  $("#nav-menu").innerHTML =
    SITE.nav.map((n) => `<li><a href="#${n.id}">${esc(n.label)}</a></li>`).join("") +
    `<li class="nav__call"><a class="btn btn--ember btn--sm" href="tel:${SITE.phone.tel}">${icon("phone")} ${esc(SITE.phone.display)}</a></li>`;
}

function renderHero() {
  const h = SITE.hero;
  $("[data-render='hero']").innerHTML = `
    <div class="container hero__grid">
      <div class="hero__copy reveal">
        <p class="kicker kicker--light">${esc(SITE.kicker)}</p>
        <h1 class="hero__title" id="hero-title">${esc(SITE.shortName)}</h1>
        <p class="hero__tagline">${esc(SITE.tagline)}</p>
        <p class="hero__intro">${esc(SITE.heroIntro)}</p>
        ${statusHTML()}
        <div class="hero__cta" data-hero-cta>
          <a class="btn btn--ember btn--lg" href="tel:${SITE.phone.tel}">${icon("phone")} Pozovi</a>
          <a class="btn btn--ghost btn--lg" href="${esc(SITE.links.directions)}" target="_blank" rel="noopener">${icon("nav")} Navigacija</a>
        </div>
        <a class="rating-line" href="${esc(SITE.links.googleReviews)}" target="_blank" rel="noopener">
          ${stars()} <strong>${esc(SITE.rating.display)}</strong> na ${esc(SITE.rating.source)}-u <span>(${esc(SITE.rating.countLabel)})</span>
        </a>
      </div>
      <figure class="hero__media reveal">
        ${imgBox(h.image, h.imageAlt, "hero__img", true)}
        <figcaption class="hero__badge">${icon("flame")} ${esc(h.badge)}</figcaption>
      </figure>
    </div>`;
}

function renderAbout() {
  const a = SITE.about;
  $("[data-render='about']").innerHTML = `
    <div class="container">
      <div class="about__grid">
        ${sectionHead(a.kicker, a.title, "o-nama")}
        <div class="about__text reveal">${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      </div>
      <ul class="highlights">
        ${a.highlights.map((h) => `
          <li class="highlight reveal">
            <span class="highlight__icon">${icon(h.icon)}</span>
            <strong>${esc(h.title)}</strong><span>${esc(h.text)}</span>
          </li>`).join("")}
      </ul>
    </div>`;
}

function renderSpecialties() {
  const s = SITE.specialties;
  const f = s.featured;
  const others = s.others.filter((o) => o.show);
  $("[data-render='specialties']").innerHTML = `
    <div class="container">
      ${sectionHead(s.kicker, s.title, "specijalitet")}
      <article class="feature reveal">
        ${imgBox(f.image, f.imageAlt, "feature__img")}
        <div class="feature__body">
          <p class="feature__label">${icon("flame")} ${esc(f.label)}</p>
          <h3>${esc(f.name)}</h3>
          <p>${esc(f.desc)}</p>
          <a class="btn btn--ember" href="tel:${SITE.phone.tel}">${icon("phone")} Pozovi i pitaj za danas</a>
        </div>
      </article>
      <div class="spec-cards">
        ${others.map((o) => `
          <article class="spec-card reveal">
            <span class="spec-card__icon">${icon(o.icon)}</span>
            <h3>${esc(o.name)}</h3>
            <p>${esc(o.desc)}</p>
          </article>`).join("")}
      </div>
    </div>`;
}

function renderMenu() {
  const m = SITE.menu;
  $("[data-render='menu']").innerHTML = `
    <div class="container">
      ${sectionHead(m.kicker, m.title, "jelovnik", `<p class="section-lead">${esc(m.intro)}</p>`)}
      <div class="menu-card reveal">
        <div class="menu-card__inner">
          ${m.categories.map((c) => {
            const items = c.items.filter((i) => i.show !== false);
            if (!items.length) return "";
            return `
              <section class="menu-cat">
                <h3>${esc(c.title)}</h3>
                <ul>
                  ${items.map((i) => `
                    <li class="menu-item">
                      <div class="menu-item__row">
                        <span class="menu-item__name">${esc(i.name)}</span>
                        ${i.price ? `<span class="menu-item__dots" aria-hidden="true"></span><span class="menu-item__price">${esc(i.price)}</span>` : ""}
                      </div>
                      ${i.desc ? `<p class="menu-item__desc">${esc(i.desc)}</p>` : ""}
                    </li>`).join("")}
                </ul>
              </section>`;
          }).join("")}
        </div>
        <p class="menu-card__note">${esc(m.note)} <a href="tel:${SITE.phone.tel}">${esc(SITE.phone.display)}</a></p>
      </div>
    </div>`;
}

function renderGallery() {
  const g = SITE.gallery;
  $("[data-render='gallery']").innerHTML = `
    <div class="container">
      ${sectionHead(g.kicker, g.title, "galerija")}
      <ul class="gallery">
        ${g.items.map((it, i) => `
          <li class="gallery__item ${it.feature ? "is-feature" : ""} ${it.wide ? "is-wide" : ""} reveal">
            <button type="button" class="gallery__btn" data-gallery-index="${i}" aria-label="Uvećaj: ${esc(it.alt)}">
              ${imgBox(it.src, it.alt, "", false, it.pos)}
            </button>
          </li>`).join("")}
      </ul>
    </div>`;
}

function renderReviews() {
  const r = SITE.reviews;
  $("[data-render='reviews']").innerHTML = `
    <div class="container">
      ${sectionHead(r.kicker, r.title, "utisci")}
      <div class="reviews__grid">
        <aside class="score reveal" aria-label="Ocena na Google-u">
          <p class="score__value">${esc(SITE.rating.display)}</p>
          ${stars()}
          <p class="score__meta">na ${esc(SITE.rating.source)}-u · ${esc(SITE.rating.countLabel)}</p>
          <h3 class="score__themes-title">${esc(r.themesTitle)}</h3>
          <ul class="chips">${r.themes.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <a class="btn btn--dark" href="${esc(SITE.links.googleReviews)}" target="_blank" rel="noopener">Pročitaj sve recenzije na Google-u ${icon("external")}</a>
        </aside>
        <ul class="review-list">
          ${r.items.map((it) => `
            <li class="review reveal">
              ${stars()}<span class="sr-only">Ocena 5 od 5.</span>
              <p class="review__text">${esc(it.text)}</p>
              <p class="review__who"><strong>${esc(r.source)}</strong>${it.meta ? ` · ${esc(it.meta)}` : ""}</p>
            </li>`).join("")}
        </ul>
      </div>
      <p class="reviews__note">${esc(r.note)}</p>
    </div>`;
}

function renderInfo() {
  const inf = SITE.info;
  $("[data-render='info']").innerHTML = `
    <div class="container">
      ${sectionHead(inf.kicker, inf.title, "kontakt")}
      <div class="info__grid">
        <div class="info-card info-card--hours reveal">
          <h3>${icon("clock")} Radno vreme</h3>
          ${statusHTML()}
          <table class="hours">
            <caption class="sr-only">Radno vreme po danima</caption>
            <tbody>
              ${SITE.hours.map((d, i) => `
                <tr data-hours-row="${i}" class="${d.closed ? "is-closed" : ""}">
                  <th scope="row">${esc(d.day)} <span class="today-badge">danas</span></th>
                  <td>${esc(hoursText(d))}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div class="info-card reveal">
          <h3>${icon("pin")} Adresa i telefon</h3>
          <address class="contact">
            <p><strong>${esc(SITE.address.street)}</strong><br>${esc(SITE.address.area)}, ${esc(SITE.address.postalCode)} ${esc(SITE.address.city)}</p>
            <p><a class="contact__phone" href="tel:${SITE.phone.tel}">${icon("phone")} ${esc(SITE.phone.display)}</a></p>
          </address>
          <ul class="facts">
            ${inf.facts.map((f) => `<li>${icon(f.icon)}<div><strong>${esc(f.title)}</strong><span>${esc(f.text)}</span></div></li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="map reveal">
        <div class="map__frame">
          <iframe src="${esc(SITE.links.mapEmbed)}" title="Mapa: ${esc(SITE.name)}, ${esc(SITE.address.short)}" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
        <div class="map__bar">
          <p>${icon("pin")} ${esc(SITE.address.short)}</p>
          <a class="btn btn--ember" href="${esc(SITE.links.directions)}" target="_blank" rel="noopener">${icon("nav")} Otvori navigaciju</a>
        </div>
      </div>
    </div>`;
}

function renderFooter() {
  const socials = [
    { key: "website", label: "Sajt", icon: "globe" },
    { key: "facebook", label: "Facebook", icon: "facebook" },
    { key: "instagram", label: "Instagram", icon: "instagram" },
  ].filter((s) => SITE.links[s.key]);
  $("[data-render='footer']").innerHTML = `
    <div class="container footer__grid">
      <div>
        <p class="footer__name">${esc(SITE.name)}</p>
        <p class="footer__tag">${esc(SITE.tagline)}</p>
      </div>
      <div>
        <p>${esc(SITE.address.short)}</p>
        <p><a href="tel:${SITE.phone.tel}">${esc(SITE.phone.display)}</a></p>
      </div>
      <div>
        ${compactHours().map((l) => `<p>${esc(l)}</p>`).join("")}
      </div>
      ${socials.length ? `<ul class="socials">${socials.map((s) => `<li><a href="${esc(SITE.links[s.key])}" target="_blank" rel="noopener" aria-label="${s.label}">${icon(s.icon)}</a></li>`).join("")}</ul>` : ""}
    </div>
    <div class="container footer__bottom">
      <p>© ${new Date().getFullYear()} ${esc(SITE.name)}</p>
    </div>`;
  $("[data-render='fab']").innerHTML = `${icon("phone")} Pozovi`;
  $("[data-render='fab']").setAttribute("href", `tel:${SITE.phone.tel}`);
  $("[data-render='fab']").setAttribute("aria-label", `Pozovi ${SITE.phone.display}`);
}

/* JSON-LD šema za Google (lokalna pretraga). Pravi se iz SITE automatski. */
function renderSchema() {
  const groups = {};
  SITE.hours.filter((d) => !d.closed).forEach((d) => {
    const k = `${d.open}-${d.close}`;
    (groups[k] = groups[k] || { "@type": "OpeningHoursSpecification", dayOfWeek: [], opens: d.open, closes: d.close }).dayOfWeek.push(d.schema);
  });
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE.name,
    telephone: SITE.phone.international,
    url: location.href.split("#")[0],
    image: new URL(SITE.hero.image, location.href).href,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.links.googleReviews,
    openingHoursSpecification: Object.values(groups),
    priceRange: SITE.priceRange.schema,
    servesCuisine: SITE.schema.cuisine,
  };
  // PROVERITI: aggregateRating (ocena i broj recenzija sa Google-a)
  if (SITE.schema.includeRating) {
    data.aggregateRating = { "@type": "AggregateRating", ratingValue: SITE.rating.value, reviewCount: SITE.rating.count, bestRating: 5 };
  }
  const sameAs = ["website", "facebook", "instagram"].map((k) => SITE.links[k]).filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  $("#schema").textContent = JSON.stringify(data);
}

/* =====================================================================
   PONAŠANJE (meni, lightbox, animacije, plutajuće dugme)
   ===================================================================== */
function initNav() {
  // Klik na logo u zaglavlju osvežava sajt (stranica se ponovo učita i počinje od vrha).
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a.logo");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    try { history.scrollRestoration = "manual"; } catch (err) { /* stariji pregledač: ostaje podrazumevano */ }
    window.scrollTo(0, 0);
    location.reload();
  });
  const toggle = $(".nav__toggle");
  const menu = $("#nav-menu");
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Zatvori meni" : "Otvori meni";
    document.body.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setOpen(false); toggle.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (document.body.classList.contains("menu-open") && !e.target.closest(".nav")) setOpen(false);
  });
  // senka ispod zaglavlja posle skrolovanja
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initLightbox() {
  const dlg = $("#lightbox");
  const img = $(".lightbox__img", dlg);
  const cap = $(".lightbox__caption", dlg);
  let list = [];
  let pos = 0;

  const show = () => {
    const it = list[pos];
    img.src = it.src; img.alt = it.alt;
    cap.textContent = `${it.alt} (${pos + 1}/${list.length})`;
  };
  const step = (d) => { pos = (pos + d + list.length) % list.length; show(); };

  $(".gallery").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-gallery-index]");
    if (!btn || btn.querySelector(".is-missing")) return;
    // samo slike koje su se stvarno učitale
    list = $$("[data-gallery-index]")
      .filter((b) => !b.querySelector(".is-missing"))
      .map((b) => SITE.gallery.items[Number(b.dataset.galleryIndex)]);
    pos = list.indexOf(SITE.gallery.items[Number(btn.dataset.galleryIndex)]);
    show();
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    $(".lightbox__close", dlg).focus();
  });
  $(".lightbox__prev", dlg).addEventListener("click", () => step(-1));
  $(".lightbox__next", dlg).addEventListener("click", () => step(1));
  $(".lightbox__close", dlg).addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // klik pored slike
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  // prevlačenje prstom na telefonu
  let x0 = null;
  dlg.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    x0 = null;
  });
}

/* ---------- Efekti pri skrolu ----------
   Sve je suptilno i isključuje se ako korisnik ima uključeno "smanjeno kretanje".
   - traka napretka na vrhu
   - zaglavlje dobija pozadinu/senku posle skrolovanja
   - blagi parallax na slici u hero delu
   - aktivna stavka menija prati sekciju koja je na ekranu
   - sekcije ispod prvog ekrana se nežno pojave kad dođu na red
     (sve na prvom ekranu je odmah vidljivo, pa se stranica ne "slaže" pred očima) */
function initScrollEffects() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = $(".site-header");
  const bar = $("#progress");
  const hero = $(".hero");
  const media = $(".hero__media");
  const sections = $$("main > section[id]");
  const links = $$("#nav-menu a[href^='#']");
  let ticking = false;

  const update = () => {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("is-scrolled", y > 8);
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    if (!reduce && media && hero && y < hero.offsetHeight) media.style.setProperty("--py", `${Math.round(y * 0.07)}px`);

    let current = null;
    const line = window.innerHeight * 0.35;
    sections.forEach((sec) => { if (sec.getBoundingClientRect().top <= line) current = sec.id; });
    links.forEach((a) => {
      const on = a.getAttribute("href") === "#" + current;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update);
  update();

  // Pojavljivanje sekcija: ponavlja se SVAKI put kad element uđe na ekran (i pri skrolu naniže i naviše).
  // Kad element potpuno izađe sa ekrana, ponovo se "pripremi" (sakrije), pa se pri sledećem ulasku nežno pojavi.
  // Ono što je na prvom ekranu pri učitavanju odmah je vidljivo, pa se hero ne slaže pred očima.
  if (reduce || !("IntersectionObserver" in window)) return;
  const vh = window.innerHeight;
  const targets = $$(".reveal");
  const seen = new Map(); // roditelj -> broj elemenata, za blago kašnjenje u nizu
  targets.forEach((el) => {
    const n = seen.get(el.parentNode) || 0;
    seen.set(el.parentNode, n + 1);
    el.style.setProperty("--d", `${Math.min(n, 5) * 70}ms`);
    const r = el.getBoundingClientRect();
    el.classList.add("will-reveal");
    if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add("is-visible"); // već na ekranu: bez animacije
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const el = en.target;
      if (en.isIntersecting && (en.intersectionRatio >= 0.05 || en.intersectionRect.height > window.innerHeight * 0.2)) {
        el.classList.add("is-visible");
      } else if (!en.isIntersecting) {
        // potpuno van ekrana: pripremi za sledeći ulazak, iz smera odakle će stići
        el.style.setProperty("--dy", en.boundingClientRect.top < 0 ? "-14px" : "18px");
        el.classList.remove("is-visible");
      }
    });
  }, { rootMargin: "0px 0px -7% 0px", threshold: [0, 0.05] });
  targets.forEach((el) => io.observe(el));
}

/* Plutajuće "Pozovi" dugme se pojavljuje tek kad dugmad iz hero dela nestanu sa ekrana. */
function initFab() {
  const fab = $("[data-render='fab']");
  const cta = $("[data-hero-cta]");
  if (!("IntersectionObserver" in window) || !cta) { fab.classList.add("is-visible"); return; }
  new IntersectionObserver(([en]) => fab.classList.toggle("is-visible", !en.isIntersecting)).observe(cta);
}

/* ---------- Poziv ----------
   Na telefonu (na pravom sajtu) klik na "Pozovi" pokreće poziv preko tel: linka.
   Na računaru i u okviru za pregled (gde pozivi ne rade) otvara se prozorčić sa brojem
   i dugmetom "Kopiraj broj", umesto praznog taba. */
function initCall() {
  const dlg = $("#call-dialog");
  const num = $(".call__number", dlg);
  const copyBtn = $(".call__copy", dlg);
  const callLink = $(".call__link", dlg);
  num.textContent = SITE.phone.display;
  callLink.setAttribute("href", `tel:${SITE.phone.tel}`);

  const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  callLink.hidden = desktop || inFrame; // na računaru dugme "Pozovi" nema smisla

  const openDialog = () => {
    copyBtn.textContent = "Kopiraj broj";
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    copyBtn.focus();
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="tel:"]');
    if (!a || a.hasAttribute("data-native")) return;

    // Računar: nema aplikacije za pozive, pa umesto praznog taba prikaži broj.
    if (desktop) { e.preventDefault(); openDialog(); return; }

    // Okvir za pregled (npr. claude.ai) blokira pozive i javlja "link can't be opened",
    // pa tu odmah prikaži broj. Na pravom sajtu inFrame je false.
    if (inFrame) { e.preventDefault(); openDialog(); return; }

    // Telefon na pravom sajtu: pusti pravi tel: link, otvara se aplikacija za pozive.
  });

  copyBtn.addEventListener("click", async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(SITE.phone.display); ok = true; } catch (e) { /* ispod: rezervni način */ }
    if (!ok) {
      try {
        const r = document.createRange(); r.selectNodeContents(num);
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        ok = document.execCommand("copy");
      } catch (e) { /* broj je ionako prikazan i može se označiti */ }
    }
    copyBtn.textContent = ok ? "Kopirano ✓" : "Označi broj i kopiraj";
  });
  $(".call__close", dlg).addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
}

/* ---------- Ekran za učitavanje ----------
   Pokriva stranicu dok se ne učitaju fontovi, SVE slike i mapa, pa se sajt pojavi odjednom,
   a ne element po element. Najduže čeka MAX_WAIT ms, da ne ostane zaglavljen. */
const PRELOAD = { MIN_SHOW: 450, MAX_WAIT: 6000, FONT_WAIT: 2500, MAP_WAIT: 4500 };

function whenAssetsReady() {
  // slike niže na stranici imaju loading="lazy" i ne učitavaju se dok je ekran preko stranice, pa se na njih ne čeka
  const imgs = $$("img:not([loading='lazy'])").filter((i) => !i.closest("dialog")).map((img) => new Promise((res) => {
    if (img.complete) return res();
    img.addEventListener("load", res, { once: true });
    img.addEventListener("error", res, { once: true });
  }));
  // mapa (iframe) se učitava odmah, pa je spremna kad stigneš do dna; najduže se čeka MAP_WAIT ms
  const maps = $$("iframe").map((f) => new Promise((res) => {
    f.addEventListener("load", res, { once: true });
    setTimeout(res, PRELOAD.MAP_WAIT);
  }));
  const fonts = Promise.race([
    (document.fonts && document.fonts.ready) || Promise.resolve(),
    new Promise((r) => setTimeout(r, PRELOAD.FONT_WAIT)),
  ]);
  return Promise.all([...imgs, ...maps, fonts]);
}

function hidePreloader(startedAt) {
  const pl = $("#preloader");
  const finish = () => {
    document.documentElement.classList.remove("is-loading");
    if (!pl) return;
    pl.classList.add("is-done");
    setTimeout(() => pl.remove(), 700);
  };
  const wait = Math.max(0, PRELOAD.MIN_SHOW - (performance.now() - startedAt));
  setTimeout(finish, wait);
}

/* ---------- Pokretanje ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderHero();
  renderAbout();
  renderSpecialties();
  renderMenu();
  renderGallery();
  renderReviews();
  renderInfo();
  renderFooter();
  renderSchema();

  updateStatus();
  setInterval(updateStatus, 60 * 1000); // osvežava "otvoreno/zatvoreno" svakog minuta

  initNav();
  initLightbox();
  initScrollEffects();
  initFab();
  initCall();

  // sve je ispisano; sačekaj slike i fontove pa otkrij stranicu odjednom
  const t0 = performance.now();
  Promise.race([whenAssetsReady(), new Promise((r) => setTimeout(r, PRELOAD.MAX_WAIT))]).then(() => hidePreloader(t0));
});
