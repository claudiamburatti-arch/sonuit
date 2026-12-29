/**
 * Sonuit deck - placeholder fronts.
 * Replace svg/content with final artwork as needed.
 * The back is the provided image (assets/img/dorso.jpg).
 */
const SONUIT_BACK = "assets/img/dorso.jpg";

const CARD_TITLES = {
  "c01": "Il Faro Silente",
  "c02": "La Scala delle Nuvole",
  "c03": "La Volpe dell'Orologio",
  "c04": "La Balena di Carta",
  "c05": "Il Giardino dei Tasti",
  "c06": "Il Funambolo",
  "c07": "La Chiave nel Bosco",
  "c08": "La Luna Pescatrice",
  "c09": "Il Tempio del Vento",
  "c10": "Il Pesce-Città",
  "c11": "La Porta nel Deserto",
  "c12": "L'Orchestra degli Alberi",
  "c13": "Lo Specchio del Cielo",
  "c14": "Il Mercante di Stelle",
  "c15": "Il Ponte delle Maschere",
  "c16": "La Radice del Mondo",
};

const SONUIT_CARDS = [
  {
    id: "c01",
    title: "Il Faro Silente",
    family: "atmosfera",
    svg: svgCard("c01", "Il Faro Silente", "01")
  },
  {
    id: "c02",
    title: "La Scala delle Nuvole",
    family: "sogno",
    svg: svgCard("c02", "La Scala delle Nuvole", "02")
  },
  {
    id: "c03",
    title: "La Volpe dell'Orologio",
    family: "tempo",
    svg: svgCard("c03", "La Volpe dell'Orologio", "03")
  },
  {
    id: "c04",
    title: "La Balena di Carta",
    family: "mare",
    svg: svgCard("c04", "La Balena di Carta", "04")
  },
  {
    id: "c05",
    title: "Il Giardino dei Tasti",
    family: "musica",
    svg: svgCard("c05", "Il Giardino dei Tasti", "05")
  },
  {
    id: "c06",
    title: "Il Funambolo",
    family: "equilibrio",
    svg: svgCard("c06", "Il Funambolo", "06")
  },
  {
    id: "c07",
    title: "La Chiave nel Bosco",
    family: "mistero",
    svg: svgCard("c07", "La Chiave nel Bosco", "07")
  },
  {
    id: "c08",
    title: "La Luna Pescatrice",
    family: "notte",
    svg: svgCard("c08", "La Luna Pescatrice", "08")
  },
  {
    id: "c09",
    title: "Il Tempio del Vento",
    family: "viaggio",
    svg: svgCard("c09", "Il Tempio del Vento", "09")
  },
  {
    id: "c10",
    title: "Il Pesce-Città",
    family: "mondo",
    svg: svgCard("c10", "Il Pesce-Città", "10")
  },
  {
    id: "c11",
    title: "La Porta nel Deserto",
    family: "soglia",
    svg: svgCard("c11", "La Porta nel Deserto", "11")
  },
  {
    id: "c12",
    title: "L'Orchestra degli Alberi",
    family: "natura",
    svg: svgCard("c12", "L'Orchestra degli Alberi", "12")
  },
  {
    id: "c13",
    title: "Lo Specchio del Cielo",
    family: "riflesso",
    svg: svgCard("c13", "Lo Specchio del Cielo", "13")
  },
  {
    id: "c14",
    title: "Il Mercante di Stelle",
    family: "meraviglia",
    svg: svgCard("c14", "Il Mercante di Stelle", "14")
  },
  {
    id: "c15",
    title: "Il Ponte delle Maschere",
    family: "teatro",
    svg: svgCard("c15", "Il Ponte delle Maschere", "15")
  },
  {
    id: "c16",
    title: "La Radice del Mondo",
    family: "origine",
    svg: svgCard("c16", "La Radice del Mondo", "16")
  },
];

function svgCard(id, title, num){
  const a = id.replace(/[^a-z0-9]/gi,'');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150" role="img" aria-label="Carta ${escapeXml(title)}">
  <defs>
    <linearGradient id="${a}bg" x1="0" y1="0" x2=".3" y2="1">
      <stop offset="0%" stop-color="#3a5678"/>
      <stop offset="100%" stop-color="#1a2e46"/>
    </linearGradient>
    <pattern id="${a}p" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
      <circle cx="5" cy="5" r=".7" fill="#d4b06a" opacity=".25"/>
    </pattern>
  </defs>
  <rect x="2" y="2" width="96" height="146" rx="5" fill="#f3ecdf"/>
  <rect x="3.5" y="3.5" width="93" height="143" rx="4" fill="none" stroke="#b8924a" stroke-width=".8"/>
  <rect x="5.5" y="5.5" width="89" height="139" rx="3.2" fill="none" stroke="#b8924a" stroke-width=".3" opacity=".7"/>
  <g clip-path="url(#${a}clip)">
    <rect x="6" y="8" width="88" height="118" fill="url(#${a}bg)"/>
    <rect x="6" y="8" width="88" height="118" fill="url(#${a}p)"/>
    <ellipse cx="50" cy="62" rx="28" ry="28" fill="none" stroke="#d4b06a" stroke-width=".7" opacity=".7"/>
    <ellipse cx="50" cy="62" rx="20" ry="20" fill="none" stroke="#d4b06a" stroke-width=".5" opacity=".5"/>
    <path d="M50 30 L53 56 L79 62 L53 68 L50 94 L47 68 L21 62 L47 56 Z" fill="#d4b06a" opacity=".25" stroke="#d4b06a" stroke-width=".5"/>
    <circle cx="50" cy="62" r="4" fill="#d4b06a" opacity=".55"/>
    <text x="50" y="67" font-family="Georgia,serif" font-size="16" fill="#e8d3a0" text-anchor="middle" opacity=".9">${escapeXml(num)}</text>
    <text x="50" y="112" font-family="Georgia,serif" font-size="4.2" fill="#d8ccb0" text-anchor="middle" letter-spacing="2" opacity=".85">SONUIT</text>
  </g>
  <defs><clipPath id="${a}clip"><rect x="6" y="8" width="88" height="118" rx="3"/></clipPath></defs>
  <rect x="6" y="8" width="88" height="118" rx="2.5" fill="none" stroke="#c9a86a" stroke-width=".7"/>
  <text x="50" y="137" font-family="Georgia,serif" font-size="5.2" fill="#3a332a" text-anchor="middle" letter-spacing=".5">${escapeXml(title)}</text>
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
