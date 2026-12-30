/**
 * Sonuit deck - 26 pictorial cards.
 * Artwork provided by the user for educational use.
 * The back is the provided image (assets/img/dorso.jpg).
 */
const SONUIT_BACK = "assets/img/dorso.jpg";

const CARD_TITLES = {
  "c01": "Tramonto sulla Hudson",
  "c02": "Nuvole al chiaro di luna",
  "c03": "Traccia di pietre",
  "c04": "Il bucato al sole",
  "c05": "Studio di cielo I",
  "c06": "Studio di cielo II",
  "c07": "Studio di cielo III",
  "c08": "Effetto serale",
  "c09": "Aurora boreale",
  "c10": "Disegno di montagna",
  "c11": "Cielo di Giamaica",
  "c12": "Orizzonte sospeso",
  "c13": "Bagliore della sera",
  "c14": "Collezione di nuvole",
  "c15": "Arenig, Galles del Nord",
  "c16": "Monti Y Garn",
  "c17": "Ai-Petri in Crimea",
  "c18": "Campo dipinto",
  "c19": "Le cifre",
  "c20": "Montagne blu",
  "c21": "Sole sul lago",
  "c22": "Sul mare",
  "c23": "Sera in Groenlandia",
  "c24": "Chimborazo",
  "c25": "Cascate del Niagara",
  "c26": "Senza titolo",
};

const SONUIT_CARDS = [
  {
    id: "c01",
    title: "Tramonto sulla Hudson",
    family: "atmosfera",
    image: "assets/cards/c01.jpg",
    svg: photoCard("c01", "Tramonto sulla Hudson", "01", "assets/cards/c01.jpg")
  },
  {
    id: "c02",
    title: "Nuvole al chiaro di luna",
    family: "notte",
    image: "assets/cards/c02.jpg",
    svg: photoCard("c02", "Nuvole al chiaro di luna", "02", "assets/cards/c02.jpg")
  },
  {
    id: "c03",
    title: "Traccia di pietre",
    family: "equilibrio",
    image: "assets/cards/c03.jpg",
    svg: photoCard("c03", "Traccia di pietre", "03", "assets/cards/c03.jpg")
  },
  {
    id: "c04",
    title: "Il bucato al sole",
    family: "origine",
    image: "assets/cards/c04.jpg",
    svg: photoCard("c04", "Il bucato al sole", "04", "assets/cards/c04.jpg")
  },
  {
    id: "c05",
    title: "Studio di cielo I",
    family: "atmosfera",
    image: "assets/cards/c05.jpg",
    svg: photoCard("c05", "Studio di cielo I", "05", "assets/cards/c05.jpg")
  },
  {
    id: "c06",
    title: "Studio di cielo II",
    family: "sogno",
    image: "assets/cards/c06.jpg",
    svg: photoCard("c06", "Studio di cielo II", "06", "assets/cards/c06.jpg")
  },
  {
    id: "c07",
    title: "Studio di cielo III",
    family: "notte",
    image: "assets/cards/c07.jpg",
    svg: photoCard("c07", "Studio di cielo III", "07", "assets/cards/c07.jpg")
  },
  {
    id: "c08",
    title: "Effetto serale",
    family: "atmosfera",
    image: "assets/cards/c08.jpg",
    svg: photoCard("c08", "Effetto serale", "08", "assets/cards/c08.jpg")
  },
  {
    id: "c09",
    title: "Aurora boreale",
    family: "meraviglia",
    image: "assets/cards/c09.jpg",
    svg: photoCard("c09", "Aurora boreale", "09", "assets/cards/c09.jpg")
  },
  {
    id: "c10",
    title: "Disegno di montagna",
    family: "viaggio",
    image: "assets/cards/c10.jpg",
    svg: photoCard("c10", "Disegno di montagna", "10", "assets/cards/c10.jpg")
  },
  {
    id: "c11",
    title: "Cielo di Giamaica",
    family: "atmosfera",
    image: "assets/cards/c11.jpg",
    svg: photoCard("c11", "Cielo di Giamaica", "11", "assets/cards/c11.jpg")
  },
  {
    id: "c12",
    title: "Orizzonte sospeso",
    family: "mistero",
    image: "assets/cards/c12.jpg",
    svg: photoCard("c12", "Orizzonte sospeso", "12", "assets/cards/c12.jpg")
  },
  {
    id: "c13",
    title: "Bagliore della sera",
    family: "atmosfera",
    image: "assets/cards/c13.jpg",
    svg: photoCard("c13", "Bagliore della sera", "13", "assets/cards/c13.jpg")
  },
  {
    id: "c14",
    title: "Collezione di nuvole",
    family: "sogno",
    image: "assets/cards/c14.jpg",
    svg: photoCard("c14", "Collezione di nuvole", "14", "assets/cards/c14.jpg")
  },
  {
    id: "c15",
    title: "Arenig, Galles del Nord",
    family: "natura",
    image: "assets/cards/c15.jpg",
    svg: photoCard("c15", "Arenig, Galles del Nord", "15", "assets/cards/c15.jpg")
  },
  {
    id: "c16",
    title: "Monti Y Garn",
    family: "natura",
    image: "assets/cards/c16.jpg",
    svg: photoCard("c16", "Monti Y Garn", "16", "assets/cards/c16.jpg")
  },
  {
    id: "c17",
    title: "Ai-Petri in Crimea",
    family: "meraviglia",
    image: "assets/cards/c17.jpg",
    svg: photoCard("c17", "Ai-Petri in Crimea", "17", "assets/cards/c17.jpg")
  },
  {
    id: "c18",
    title: "Campo dipinto",
    family: "natura",
    image: "assets/cards/c18.jpg",
    svg: photoCard("c18", "Campo dipinto", "18", "assets/cards/c18.jpg")
  },
  {
    id: "c19",
    title: "Le cifre",
    family: "mistero",
    image: "assets/cards/c19.jpg",
    svg: photoCard("c19", "Le cifre", "19", "assets/cards/c19.jpg")
  },
  {
    id: "c20",
    title: "Montagne blu",
    family: "sogno",
    image: "assets/cards/c20.jpg",
    svg: photoCard("c20", "Montagne blu", "20", "assets/cards/c20.jpg")
  },
  {
    id: "c21",
    title: "Sole sul lago",
    family: "riflesso",
    image: "assets/cards/c21.jpg",
    svg: photoCard("c21", "Sole sul lago", "21", "assets/cards/c21.jpg")
  },
  {
    id: "c22",
    title: "Sul mare",
    family: "mare",
    image: "assets/cards/c22.jpg",
    svg: photoCard("c22", "Sul mare", "22", "assets/cards/c22.jpg")
  },
  {
    id: "c23",
    title: "Sera in Groenlandia",
    family: "atmosfera",
    image: "assets/cards/c23.jpg",
    svg: photoCard("c23", "Sera in Groenlandia", "23", "assets/cards/c23.jpg")
  },
  {
    id: "c24",
    title: "Chimborazo",
    family: "meraviglia",
    image: "assets/cards/c24.jpg",
    svg: photoCard("c24", "Chimborazo", "24", "assets/cards/c24.jpg")
  },
  {
    id: "c25",
    title: "Cascate del Niagara",
    family: "mare",
    image: "assets/cards/c25.jpg",
    svg: photoCard("c25", "Cascate del Niagara", "25", "assets/cards/c25.jpg")
  },
  {
    id: "c26",
    title: "Senza titolo",
    family: "origine",
    image: "assets/cards/c26.jpg",
    svg: photoCard("c26", "Senza titolo", "26", "assets/cards/c26.jpg")
  }
];

function photoCard(id, title, num, img){
  const a = id.replace(/[^a-z0-9]/gi,'');
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 100 150" role="img" aria-label="Carta ${escapeXml(title)}">
  <defs>
    <clipPath id="${a}clip"><rect x="6" y="8" width="88" height="118" rx="2.5"/></clipPath>
    <linearGradient id="${a}shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1a1712" stop-opacity=".18"/>
      <stop offset="55%" stop-color="#1a1712" stop-opacity="0"/>
      <stop offset="100%" stop-color="#1a1712" stop-opacity=".35"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="96" height="146" rx="5" fill="#f3ecdf"/>
  <rect x="3.5" y="3.5" width="93" height="143" rx="4" fill="none" stroke="#b8924a" stroke-width=".8"/>
  <rect x="5.5" y="5.5" width="89" height="139" rx="3.2" fill="none" stroke="#b8924a" stroke-width=".3" opacity=".7"/>
  <g clip-path="url(#${a}clip)">
    <rect x="6" y="8" width="88" height="118" fill="#243447"/>
    <image href="${escapeXml(img)}" xlink:href="${escapeXml(img)}" x="6" y="8" width="88" height="118" preserveAspectRatio="xMidYMid slice"/>
    <rect x="6" y="8" width="88" height="118" fill="url(#${a}shade)"/>
    <circle cx="13" cy="15" r="5.2" fill="#1d1914" opacity=".55" stroke="#d4b06a" stroke-width=".35"/>
    <text x="13" y="16.7" font-family="Georgia,serif" font-size="4" fill="#f0dfb8" text-anchor="middle">${escapeXml(num)}</text>
    <text x="50" y="121" font-family="Georgia,serif" font-size="3.8" fill="#f0dfb8" text-anchor="middle" letter-spacing="2" opacity=".9">SONUIT</text>
  </g>
  <rect x="6" y="8" width="88" height="118" rx="2.5" fill="none" stroke="#c9a86a" stroke-width=".7"/>
  <text x="50" y="137" font-family="Georgia,serif" font-size="5" fill="#3a332a" text-anchor="middle" letter-spacing=".4">${escapeXml(title)}</text>
  <circle cx="50" cy="142.5" r=".8" fill="#b8924a"/>
  <line x1="30" y1="142.5" x2="46" y2="142.5" stroke="#b8924a" stroke-width=".4"/>
  <line x1="54" y1="142.5" x2="70" y2="142.5" stroke="#b8924a" stroke-width=".4"/>
</svg>`;
}

function escapeXml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function getCardById(id){ return SONUIT_CARDS.find(c=>c.id===id); }
function getDeck(){ return SONUIT_CARDS.map(c=>({...c})); }
