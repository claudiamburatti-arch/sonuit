/**
 * Sonuit deck - 40 pictorial cards.
 * Cards carry only author and (when known) year; no titles or descriptions
 * that could influence players. Cards are horizontal: the deck browser
 * (browseSvg) shows only the artwork, while in-game cards (svg) show the
 * artwork alongside the Sonuit back (assets/img/dorso.jpg).
 *
 * Cards c01-c26 use images provided for the educational project.
 * Cards c27-c40 are verified public domain / CC0 works; full credits
 * (with artwork titles and sources) are in SONUIT_CREDITS and shown
 * only in the credits section of mazzo.html.
 */
const SONUIT_BACK = "assets/img/dorso.jpg";

const SONUIT_CARDS = [
  {
    id: "c01",
    author: "Frederic Edwin Church",
    year: "1870",
    title: "Frederic Edwin Church, 1870",
    image: "assets/cards/c01.jpg",
    svg: photoCard("c01", "Frederic Edwin Church", "1870", "assets/cards/c01.jpg"),
    browseSvg: photoCardBrowse("c01", "Frederic Edwin Church", "1870", "assets/cards/c01.jpg")
  },
  {
    id: "c02",
    author: "Albert Bierstadt",
    year: "",
    title: "Albert Bierstadt",
    image: "assets/cards/c02.jpg",
    svg: photoCard("c02", "Albert Bierstadt", "", "assets/cards/c02.jpg"),
    browseSvg: photoCardBrowse("c02", "Albert Bierstadt", "", "assets/cards/c02.jpg")
  },
  {
    id: "c03",
    author: "Andy Goldsworthy",
    year: "",
    title: "Andy Goldsworthy",
    image: "assets/cards/c03.jpg",
    svg: photoCard("c03", "Andy Goldsworthy", "", "assets/cards/c03.jpg"),
    browseSvg: photoCardBrowse("c03", "Andy Goldsworthy", "", "assets/cards/c03.jpg")
  },
  {
    id: "c04",
    author: "Cuno Amiet",
    year: "",
    title: "Cuno Amiet",
    image: "assets/cards/c04.jpg",
    svg: photoCard("c04", "Cuno Amiet", "", "assets/cards/c04.jpg"),
    browseSvg: photoCardBrowse("c04", "Cuno Amiet", "", "assets/cards/c04.jpg")
  },
  {
    id: "c05",
    author: "Frank Wilbert Stokes",
    year: "",
    title: "Frank Wilbert Stokes",
    image: "assets/cards/c05.jpg",
    svg: photoCard("c05", "Frank Wilbert Stokes", "", "assets/cards/c05.jpg"),
    browseSvg: photoCardBrowse("c05", "Frank Wilbert Stokes", "", "assets/cards/c05.jpg")
  },
  {
    id: "c06",
    author: "Frank Wilbert Stokes",
    year: "",
    title: "Frank Wilbert Stokes",
    image: "assets/cards/c06.jpg",
    svg: photoCard("c06", "Frank Wilbert Stokes", "", "assets/cards/c06.jpg"),
    browseSvg: photoCardBrowse("c06", "Frank Wilbert Stokes", "", "assets/cards/c06.jpg")
  },
  {
    id: "c07",
    author: "Frank Wilbert Stokes",
    year: "",
    title: "Frank Wilbert Stokes",
    image: "assets/cards/c07.jpg",
    svg: photoCard("c07", "Frank Wilbert Stokes", "", "assets/cards/c07.jpg"),
    browseSvg: photoCardBrowse("c07", "Frank Wilbert Stokes", "", "assets/cards/c07.jpg")
  },
  {
    id: "c08",
    author: "Frank Wilbert Stokes",
    year: "",
    title: "Frank Wilbert Stokes",
    image: "assets/cards/c08.jpg",
    svg: photoCard("c08", "Frank Wilbert Stokes", "", "assets/cards/c08.jpg"),
    browseSvg: photoCardBrowse("c08", "Frank Wilbert Stokes", "", "assets/cards/c08.jpg")
  },
  {
    id: "c09",
    author: "Frederic Edwin Church",
    year: "1865",
    title: "Frederic Edwin Church, 1865",
    image: "assets/cards/c09.jpg",
    svg: photoCard("c09", "Frederic Edwin Church", "1865", "assets/cards/c09.jpg"),
    browseSvg: photoCardBrowse("c09", "Frederic Edwin Church", "1865", "assets/cards/c09.jpg")
  },
  {
    id: "c10",
    author: "Frederic Edwin Church",
    year: "1865",
    title: "Frederic Edwin Church, 1865",
    image: "assets/cards/c10.jpg",
    svg: photoCard("c10", "Frederic Edwin Church", "1865", "assets/cards/c10.jpg"),
    browseSvg: photoCardBrowse("c10", "Frederic Edwin Church", "1865", "assets/cards/c10.jpg")
  },
  {
    id: "c11",
    author: "Frederic Edwin Church",
    year: "1865",
    title: "Frederic Edwin Church, 1865",
    image: "assets/cards/c11.jpg",
    svg: photoCard("c11", "Frederic Edwin Church", "1865", "assets/cards/c11.jpg"),
    browseSvg: photoCardBrowse("c11", "Frederic Edwin Church", "1865", "assets/cards/c11.jpg")
  },
  {
    id: "c12",
    author: "",
    year: "",
    title: "",
    image: "assets/cards/c12.jpg",
    svg: photoCard("c12", "", "", "assets/cards/c12.jpg"),
    browseSvg: photoCardBrowse("c12", "", "", "assets/cards/c12.jpg")
  },
  {
    id: "c13",
    author: "Harald Sohlberg",
    year: "1893",
    title: "Harald Sohlberg, 1893",
    image: "assets/cards/c13.jpg",
    svg: photoCard("c13", "Harald Sohlberg", "1893", "assets/cards/c13.jpg"),
    browseSvg: photoCardBrowse("c13", "Harald Sohlberg", "1893", "assets/cards/c13.jpg")
  },
  {
    id: "c14",
    author: "J. W. Beatty",
    year: "",
    title: "J. W. Beatty",
    image: "assets/cards/c14.jpg",
    svg: photoCard("c14", "J. W. Beatty", "", "assets/cards/c14.jpg"),
    browseSvg: photoCardBrowse("c14", "J. W. Beatty", "", "assets/cards/c14.jpg")
  },
  {
    id: "c15",
    author: "James Dickson Innes",
    year: "1913",
    title: "James Dickson Innes, 1913",
    image: "assets/cards/c15.jpg",
    svg: photoCard("c15", "James Dickson Innes", "1913", "assets/cards/c15.jpg"),
    browseSvg: photoCardBrowse("c15", "James Dickson Innes", "1913", "assets/cards/c15.jpg")
  },
  {
    id: "c16",
    author: "Joseph P. Knight",
    year: "",
    title: "Joseph P. Knight",
    image: "assets/cards/c16.jpg",
    svg: photoCard("c16", "Joseph P. Knight", "", "assets/cards/c16.jpg"),
    browseSvg: photoCardBrowse("c16", "Joseph P. Knight", "", "assets/cards/c16.jpg")
  },
  {
    id: "c17",
    author: "Arkhip Kuindzhi",
    year: "1898–1908",
    title: "Arkhip Kuindzhi, 1898–1908",
    image: "assets/cards/c17.jpg",
    svg: photoCard("c17", "Arkhip Kuindzhi", "1898–1908", "assets/cards/c17.jpg"),
    browseSvg: photoCardBrowse("c17", "Arkhip Kuindzhi", "1898–1908", "assets/cards/c17.jpg")
  },
  {
    id: "c18",
    author: "Mary Newcomb",
    year: "",
    title: "Mary Newcomb",
    image: "assets/cards/c18.jpg",
    svg: photoCard("c18", "Mary Newcomb", "", "assets/cards/c18.jpg"),
    browseSvg: photoCardBrowse("c18", "Mary Newcomb", "", "assets/cards/c18.jpg")
  },
  {
    id: "c19",
    author: "Per Tellander",
    year: "",
    title: "Per Tellander",
    image: "assets/cards/c19.jpg",
    svg: photoCard("c19", "Per Tellander", "", "assets/cards/c19.jpg"),
    browseSvg: photoCardBrowse("c19", "Per Tellander", "", "assets/cards/c19.jpg")
  },
  {
    id: "c20",
    author: "Frederic Edwin Church",
    year: "1865",
    title: "Frederic Edwin Church, 1865",
    image: "assets/cards/c20.jpg",
    svg: photoCard("c20", "Frederic Edwin Church", "1865", "assets/cards/c20.jpg"),
    browseSvg: photoCardBrowse("c20", "Frederic Edwin Church", "1865", "assets/cards/c20.jpg")
  },
  {
    id: "c21",
    author: "J. M. W. Turner",
    year: "c. 1840",
    title: "J. M. W. Turner, c. 1840",
    image: "assets/cards/c21.jpg",
    svg: photoCard("c21", "J. M. W. Turner", "c. 1840", "assets/cards/c21.jpg"),
    browseSvg: photoCardBrowse("c21", "J. M. W. Turner", "c. 1840", "assets/cards/c21.jpg")
  },
  {
    id: "c22",
    author: "",
    year: "",
    title: "",
    image: "assets/cards/c22.jpg",
    svg: photoCard("c22", "", "", "assets/cards/c22.jpg"),
    browseSvg: photoCardBrowse("c22", "", "", "assets/cards/c22.jpg")
  },
  {
    id: "c23",
    author: "Frank Wilbert Stokes",
    year: "",
    title: "Frank Wilbert Stokes",
    image: "assets/cards/c23.jpg",
    svg: photoCard("c23", "Frank Wilbert Stokes", "", "assets/cards/c23.jpg"),
    browseSvg: photoCardBrowse("c23", "Frank Wilbert Stokes", "", "assets/cards/c23.jpg")
  },
  {
    id: "c24",
    author: "Frederic Edwin Church",
    year: "",
    title: "Frederic Edwin Church",
    image: "assets/cards/c24.jpg",
    svg: photoCard("c24", "Frederic Edwin Church", "", "assets/cards/c24.jpg"),
    browseSvg: photoCardBrowse("c24", "Frederic Edwin Church", "", "assets/cards/c24.jpg")
  },
  {
    id: "c25",
    author: "Frederic Edwin Church",
    year: "1857",
    title: "Frederic Edwin Church, 1857",
    image: "assets/cards/c25.jpg",
    svg: photoCard("c25", "Frederic Edwin Church", "1857", "assets/cards/c25.jpg"),
    browseSvg: photoCardBrowse("c25", "Frederic Edwin Church", "1857", "assets/cards/c25.jpg")
  },
  {
    id: "c26",
    author: "",
    year: "",
    title: "",
    image: "assets/cards/c26.jpg",
    svg: photoCard("c26", "", "", "assets/cards/c26.jpg"),
    browseSvg: photoCardBrowse("c26", "", "", "assets/cards/c26.jpg")
  },
  {
    id: "c27",
    author: "Claude Monet",
    year: "1906",
    title: "Claude Monet, 1906",
    image: "assets/cards/c27.jpg",
    svg: photoCard("c27", "Claude Monet", "1906", "assets/cards/c27.jpg"),
    browseSvg: photoCardBrowse("c27", "Claude Monet", "1906", "assets/cards/c27.jpg")
  },
  {
    id: "c28",
    author: "James McNeill Whistler",
    year: "1872",
    title: "James McNeill Whistler, 1872",
    image: "assets/cards/c28.jpg",
    svg: photoCard("c28", "James McNeill Whistler", "1872", "assets/cards/c28.jpg"),
    browseSvg: photoCardBrowse("c28", "James McNeill Whistler", "1872", "assets/cards/c28.jpg")
  },
  {
    id: "c29",
    author: "Katsushika Hokusai",
    year: "c. 1830–33",
    title: "Katsushika Hokusai, c. 1830–33",
    image: "assets/cards/c29.jpg",
    svg: photoCard("c29", "Katsushika Hokusai", "c. 1830–33", "assets/cards/c29.jpg"),
    browseSvg: photoCardBrowse("c29", "Katsushika Hokusai", "c. 1830–33", "assets/cards/c29.jpg")
  },
  {
    id: "c30",
    author: "Odilon Redon",
    year: "c. 1903",
    title: "Odilon Redon, c. 1903",
    image: "assets/cards/c30.jpg",
    svg: photoCard("c30", "Odilon Redon", "c. 1903", "assets/cards/c30.jpg"),
    browseSvg: photoCardBrowse("c30", "Odilon Redon", "c. 1903", "assets/cards/c30.jpg")
  },
  {
    id: "c31",
    author: "George Inness",
    year: "1893",
    title: "George Inness, 1893",
    image: "assets/cards/c31.jpg",
    svg: photoCard("c31", "George Inness", "1893", "assets/cards/c31.jpg"),
    browseSvg: photoCardBrowse("c31", "George Inness", "1893", "assets/cards/c31.jpg")
  },
  {
    id: "c32",
    author: "Winslow Homer",
    year: "1899",
    title: "Winslow Homer, 1899",
    image: "assets/cards/c32.jpg",
    svg: photoCard("c32", "Winslow Homer", "1899", "assets/cards/c32.jpg"),
    browseSvg: photoCardBrowse("c32", "Winslow Homer", "1899", "assets/cards/c32.jpg")
  },
  {
    id: "c33",
    author: "Paul Signac",
    year: "1898",
    title: "Paul Signac, 1898",
    image: "assets/cards/c33.jpg",
    svg: photoCard("c33", "Paul Signac", "1898", "assets/cards/c33.jpg"),
    browseSvg: photoCardBrowse("c33", "Paul Signac", "1898", "assets/cards/c33.jpg")
  },
  {
    id: "c34",
    author: "Jean-Baptiste Camille Corot",
    year: "c. 1866",
    title: "Jean-Baptiste Camille Corot, c. 1866",
    image: "assets/cards/c34.jpg",
    svg: photoCard("c34", "Jean-Baptiste Camille Corot", "c. 1866", "assets/cards/c34.jpg"),
    browseSvg: photoCardBrowse("c34", "Jean-Baptiste Camille Corot", "c. 1866", "assets/cards/c34.jpg")
  },
  {
    id: "c35",
    author: "Paul Cézanne",
    year: "c. 1885",
    title: "Paul Cézanne, c. 1885",
    image: "assets/cards/c35.jpg",
    svg: photoCard("c35", "Paul Cézanne", "c. 1885", "assets/cards/c35.jpg"),
    browseSvg: photoCardBrowse("c35", "Paul Cézanne", "c. 1885", "assets/cards/c35.jpg")
  },
  {
    id: "c36",
    author: "Caspar David Friedrich",
    year: "1818",
    title: "Caspar David Friedrich, 1818",
    image: "assets/cards/c36.jpg",
    svg: photoCard("c36", "Caspar David Friedrich", "1818", "assets/cards/c36.jpg"),
    browseSvg: photoCardBrowse("c36", "Caspar David Friedrich", "1818", "assets/cards/c36.jpg")
  },
  {
    id: "c37",
    author: "Samuel Palmer",
    year: "c. 1861",
    title: "Samuel Palmer, c. 1861",
    image: "assets/cards/c37.jpg",
    svg: photoCard("c37", "Samuel Palmer", "c. 1861", "assets/cards/c37.jpg"),
    browseSvg: photoCardBrowse("c37", "Samuel Palmer", "c. 1861", "assets/cards/c37.jpg")
  },
  {
    id: "c38",
    author: "Jacob van Ruisdael",
    year: "1650–55",
    title: "Jacob van Ruisdael, 1650–55",
    image: "assets/cards/c38.jpg",
    svg: photoCard("c38", "Jacob van Ruisdael", "1650–55", "assets/cards/c38.jpg"),
    browseSvg: photoCardBrowse("c38", "Jacob van Ruisdael", "1650–55", "assets/cards/c38.jpg")
  },
  {
    id: "c39",
    author: "John Constable",
    year: "1836",
    title: "John Constable, 1836",
    image: "assets/cards/c39.jpg",
    svg: photoCard("c39", "John Constable", "1836", "assets/cards/c39.jpg"),
    browseSvg: photoCardBrowse("c39", "John Constable", "1836", "assets/cards/c39.jpg")
  },
  {
    id: "c40",
    author: "Vincent van Gogh",
    year: "1889",
    title: "Vincent van Gogh, 1889",
    image: "assets/cards/c40.jpg",
    svg: photoCard("c40", "Vincent van Gogh", "1889", "assets/cards/c40.jpg"),
    browseSvg: photoCardBrowse("c40", "Vincent van Gogh", "1889", "assets/cards/c40.jpg")
  }
];

const SONUIT_CREDITS = {
  "c27": { work: "Water Lilies", source: "Art Institute of Chicago · CC0", file: "File:Claude_Monet_-_Water_Lilies_-_Google_Art_Project.jpg" },
  "c28": { work: "Nocturne: Blue and Gold—Southampton Water", source: "Art Institute of Chicago · Pubblico dominio", file: "File:James_McNeill_Whistler_-_Nocturne-_Blue_and_Gold--Southampton_Water_-_Google_Art_Project.jpg" },
  "c29": { work: "Under the Wave off Kanagawa (La grande onda)", source: "The Metropolitan Museum of Art · Pubblico dominio", file: "File:Tsunami_by_hokusai_19th_century.jpg" },
  "c30": { work: "Flower Clouds", source: "Art Institute of Chicago · Pubblico dominio", file: "File:Odilon_Redon_-_Flower_Clouds_-_Google_Art_Project.jpg" },
  "c31": { work: "The Home of the Heron", source: "Art Institute of Chicago · Pubblico dominio", file: "File:George_Inness_-_The_Home_of_the_Heron_-_Google_Art_Project.jpg" },
  "c32": { work: "After the Hurricane, Bahamas", source: "Art Institute of Chicago · Pubblico dominio", file: "File:Winslow_Homer_-_After_the_Hurricane,_Bahamas_-_Google_Art_Project.jpg" },
  "c33": { work: "Evening", source: "Art Institute of Chicago · Pubblico dominio", file: "File:Signac_-_1960.850_-_Evening.jpg" },
  "c34": { work: "Remembrance of Italy", source: "Art Institute of Chicago · Pubblico dominio", file: "File:Corot_-_Remembrance_of_Italy,_c._1866,_1887.272.jpg" },
  "c35": { work: "The Bay of Marseille, Seen from L'Estaque", source: "Art Institute of Chicago · Pubblico dominio", file: "File:Paul_Cézanne_-_The_Bay_of_Marseille,_Seen_from_L'Estaque_-_1933.1116_-_Art_Institute_of_Chicago.jpg" },
  "c36": { work: "Wanderer above the Sea of Fog", source: "Kunsthalle Hamburg · Pubblico dominio", file: "File:Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg" },
  "c37": { work: "The Early Ploughman", source: "National Gallery of Art · CC0", file: "File:Samuel_Palmer,_The_Early_Ploughman,_in_or_before_1861,_NGA_58859.jpg" },
  "c38": { work: "Landscape with the Ruins of the Castle of Egmond", source: "Pubblico dominio · Wikimedia Commons", file: "File:Jacob_van_Ruisdael_-_Landscape_with_the_Ruins_of_the_Castle_of_Egmond.jpg" },
  "c39": { work: "Stoke-by-Nayland", source: "Art Institute of Chicago · Pubblico dominio", file: "File:John_Constable_-_Stoke-by-Nayland_-_1922.4453_-_Art_Institute_of_Chicago.jpg" },
  "c40": { work: "The Starry Night", source: "Museum of Modern Art · Pubblico dominio", file: "File:VanGogh-starry_night_ballance1.jpg" },
};

function photoCard(id, author, year, img){
  const a = id.replace(/[^a-z0-9]/gi,'');
  const credit = author ? (author + (year ? ', ' + year : '')) : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 150 105" role="img" aria-label="Carta Sonuit${credit ? ': ' + escapeXml(credit) : ''}">
  <defs>
    <clipPath id="${a}art"><rect x="6" y="6" width="76" height="78" rx="2"/></clipPath>
    <clipPath id="${a}back"><rect x="86" y="6" width="58" height="78" rx="2"/></clipPath>
    <linearGradient id="${a}shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1a1712" stop-opacity=".12"/>
      <stop offset="100%" stop-color="#1a1712" stop-opacity=".22"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="146" height="101" rx="5" fill="#f3ecdf"/>
  <rect x="3.5" y="3.5" width="143" height="98" rx="4" fill="none" stroke="#b8924a" stroke-width=".8"/>
  <g clip-path="url(#${a}art)">
    <rect x="6" y="6" width="76" height="78" fill="#243447"/>
    <image href="${escapeXml(img)}" xlink:href="${escapeXml(img)}" x="6" y="6" width="76" height="78" preserveAspectRatio="xMidYMid slice"/>
    <rect x="6" y="6" width="76" height="78" fill="url(#${a}shade)"/>
  </g>
  <g clip-path="url(#${a}back)">
    <rect x="86" y="6" width="58" height="78" fill="#243447"/>
    <image href="${escapeXml(SONUIT_BACK)}" xlink:href="${escapeXml(SONUIT_BACK)}" x="86" y="6" width="58" height="78" preserveAspectRatio="xMidYMid slice"/>
  </g>
  <rect x="6" y="6" width="76" height="78" rx="2" fill="none" stroke="#c9a86a" stroke-width=".7"/>
  <rect x="86" y="6" width="58" height="78" rx="2" fill="none" stroke="#c9a86a" stroke-width=".7"/>
  <line x1="84" y1="6" x2="84" y2="84" stroke="#b8924a" stroke-width=".35" opacity=".7"/>
  <text x="75" y="93.5" font-family="Georgia,serif" font-size="4.6" fill="#3a332a" text-anchor="middle" letter-spacing=".3">${escapeXml(credit)}</text>
  <circle cx="75" cy="98" r=".7" fill="#b8924a"/>
  <line x1="48" y1="98" x2="68" y2="98" stroke="#b8924a" stroke-width=".35"/>
  <line x1="82" y1="98" x2="102" y2="98" stroke="#b8924a" stroke-width=".35"/>
</svg>`;
}

function photoCardBrowse(id, author, year, img){
  const a = id.replace(/[^a-z0-9]/gi,'') + 'b';
  const credit = author ? (author + (year ? ', ' + year : '')) : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 150 105" role="img" aria-label="Carta Sonuit${credit ? ': ' + escapeXml(credit) : ''}">
  <defs>
    <clipPath id="${a}art"><rect x="6" y="6" width="138" height="78" rx="2"/></clipPath>
    <linearGradient id="${a}shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1a1712" stop-opacity=".1"/>
      <stop offset="100%" stop-color="#1a1712" stop-opacity=".2"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="146" height="101" rx="5" fill="#f3ecdf"/>
  <rect x="3.5" y="3.5" width="143" height="98" rx="4" fill="none" stroke="#b8924a" stroke-width=".8"/>
  <g clip-path="url(#${a}art)">
    <rect x="6" y="6" width="138" height="78" fill="#243447"/>
    <image href="${escapeXml(img)}" xlink:href="${escapeXml(img)}" x="6" y="6" width="138" height="78" preserveAspectRatio="xMidYMid slice"/>
    <rect x="6" y="6" width="138" height="78" fill="url(#${a}shade)"/>
  </g>
  <rect x="6" y="6" width="138" height="78" rx="2" fill="none" stroke="#c9a86a" stroke-width=".7"/>
  <text x="75" y="93.5" font-family="Georgia,serif" font-size="4.6" fill="#3a332a" text-anchor="middle" letter-spacing=".3">${escapeXml(credit)}</text>
  <circle cx="75" cy="98" r=".7" fill="#b8924a"/>
  <line x1="48" y1="98" x2="68" y2="98" stroke="#b8924a" stroke-width=".35"/>
  <line x1="82" y1="98" x2="102" y2="98" stroke="#b8924a" stroke-width=".35"/>
</svg>`;
}

function escapeXml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function getCardById(id){ return SONUIT_CARDS.find(c=>c.id===id); }
function getDeck(){ return SONUIT_CARDS.map(c=>({...c})); }
