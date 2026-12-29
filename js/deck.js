/**
 * Sonuit deck - custom evocative cards.
 * Each card has an id, title (revealed only in context), and an inline SVG front.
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
  "c16": "La Radice del Mondo"
};


const SONUIT_CARDS = [
  {
    id: "c01",
    title: "Il Faro Silente",
    family: "atmosfera",
    palette: ["#1b3a4b","#d4a95a","#f2e6c9"],
    svg: svgCard("c01", CARD_TITLES["c01"], "#1b3a4b", "#0f2430", (a)=>`
      <defs>
        <radialGradient id="${a}g1" cx="50%" cy="30%" r="60%"><stop offset="0%" stop-color="#f6d98a" stop-opacity=".9"/><stop offset="100%" stop-color="#f6d98a" stop-opacity="0"/></radialGradient>
        <linearGradient id="${a}sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e4a5c"/><stop offset="100%" stop-color="#0b1d28"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="#122a38"/>
      <ellipse cx="50%" cy="28%" rx="28%" ry="22%" fill="url(#${a}g1)"/>
      <circle cx="50%" cy="26%" r="3.5%" fill="#f9e7a8"/>
      <path d="M47 34 L53 34 L56 72 L44 72 Z" fill="#2a2a2a"/>
      <rect x="46.5" y="30" width="7" height="5" rx="1" fill="#3a3a3a"/>
      <path d="M48 30 L50 22 L52 30 Z" fill="#6a4a3a"/>
      <rect x="0" y="68" width="100%" height="32%" fill="url(#${a}sea)"/>
      <path d="M0 72 Q15 69 30 72 T60 72 T100 72 L100 100 L0 100 Z" fill="#16384a" opacity=".8"/>
      <path d="M0 78 Q20 75 40 78 T80 78 T100 78 L100 100 L0 100 Z" fill="#0f2a38" opacity=".9"/>
      <path d="M20 85 Q25 83 30 85" fill="none" stroke="#d4a95a" stroke-width=".4" opacity=".5"/>
      <path d="M65 88 Q72 86 78 88" fill="none" stroke="#d4a95a" stroke-width=".3" opacity=".4"/>
      <g fill="#d4a95a" opacity=".7">
        <circle cx="15%" cy="18%" r=".4%"/><circle cx="78%" cy="14%" r=".3%"/><circle cx="85%" cy="35%" r=".35%"/><circle cx="10%" cy="42%" r=".25%"/>
      </g>
      <path d="M44 72 L20 100 L80 100 L56 72 Z" fill="#1a1a1a" opacity=".5"/>
    `)
  },
  {
    id: "c02",
    title: "La Scala delle Nuvole",
    family: "sogno",
    palette: ["#7a8fa3","#e8dcc8","#c9a86a"],
    svg: svgCard("c02", CARD_TITLES["c02"], "#8a9eb0", "#5c7388", (a)=>`
      <defs>
        <linearGradient id="${a}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d8cbb8"/><stop offset="50%" stop-color="#9aaebd"/><stop offset="100%" stop-color="#6f8699"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}sky)"/>
      <ellipse cx="30%" cy="65%" rx="28%" ry="12%" fill="#eef0ea" opacity=".75"/>
      <ellipse cx="70%" cy="55%" rx="30%" ry="13%" fill="#f3f1ea" opacity=".7"/>
      <ellipse cx="50%" cy="75%" rx="35%" ry="14%" fill="#e8e8e2" opacity=".8"/>
      <ellipse cx="55%" cy="40%" rx="20%" ry="9%" fill="#f6f3ee" opacity=".6"/>
      <g stroke="#c9a86a" stroke-width="1.2" fill="none">
        <line x1="42%" y1="82%" x2="46%" y2="68%"/><line x1="48%" y1="82%" x2="52%" y2="68%"/>
        <line x1="43%" y1="79%" x2="49%" y2="79%"/><line x1="44%" y1="75%" x2="50%" y2="75%"/><line x1="45%" y1="71%" x2="51%" y2="71%"/>
        <line x1="46%" y1="68%" x2="50%" y2="54%"/><line x1="52%" y1="68%" x2="56%" y2="54%"/>
        <line x1="47%" y1="65%" x2="53%" y2="65%"/><line x1="48%" y1="61%" x2="54%" y2="61%"/><line x1="49%" y1="57%" x2="55%" y2="57%"/>
        <line x1="50%" y1="54%" x2="54%" y2="40%"/><line x1="56%" y1="54%" x2="60%" y2="40%"/>
        <line x1="51%" y1="51%" x2="57%" y2="51%"/><line x1="52%" y1="47%" x2="58%" y2="47%"/><line x1="53%" y1="43%" x2="59%" y2="43%"/>
      </g>
      <path d="M58 36 Q62 30 58 24 Q64 28 66 24" fill="none" stroke="#d4a95a" stroke-width=".8"/>
      <circle cx="66%" cy="23%" r="2%" fill="none" stroke="#d4a95a" stroke-width=".6"/>
    `)
  },
  {
    id: "c03",
    title: "La Volpe dell'Orologio",
    family: "tempo",
    palette: ["#6b4a3a","#e8c98a","#2e2a28"],
    svg: svgCard("c03", CARD_TITLES["c03"], "#5a3e32", "#2e211c", (a)=>`
      <defs>
        <radialGradient id="${a}glow" cx="50%" cy="50%" r="45%"><stop offset="0%" stop-color="#f0d080" stop-opacity=".35"/><stop offset="100%" stop-color="#f0d080" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="#2b211d"/>
      <circle cx="50%" cy="48%" r="32%" fill="#3a2d28" stroke="#c9a86a" stroke-width="1.5"/>
      <circle cx="50%" cy="48%" r="28%" fill="none" stroke="#c9a86a" stroke-width=".5" opacity=".6"/>
      <circle cx="50%" cy="48%" r="30%" fill="url(#${a}glow)"/>
      ${[0,30,60,90,120,150,180,210,240,270,300,330].map((deg,i)=>{
        const r=26; const x=50+r*Math.sin(deg*Math.PI/180); const y=48-r*Math.cos(deg*Math.PI/180);
        return `<circle cx="${x}%" cy="${y}%" r="${i%3===0?1.1:0.5}%" fill="#e8c98a"/>`;
      }).join('')}
      <line x1="50%" y1="48%" x2="50%" y2="28%" stroke="#e8c98a" stroke-width="1.2" stroke-linecap="round"/>
      <line x1="50%" y1="48%" x2="64%" y2="40%" stroke="#d4a95a" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="50%" cy="48%" r="2%" fill="#e8c98a"/>
      <g transform="translate(30,62)">
        <path d="M18 18 C22 10 30 8 38 12 C44 10 48 14 44 20 C48 24 44 30 38 28 L20 30 C14 28 12 22 18 18 Z" fill="#c86a3a"/>
        <path d="M38 12 L46 4 L44 16 Z" fill="#c86a3a"/><path d="M40 13 L44 7 L43 15 Z" fill="#e8b090"/>
        <path d="M30 10 L26 2 L34 10 Z" fill="#c86a3a"/><path d="M29 9 L27 5 L32 10 Z" fill="#e8b090"/>
        <circle cx="33" cy="16" r="1.5" fill="#1a1a1a"/><circle cx="33.5" cy="15.5" r=".5" fill="#fff"/>
        <path d="M40 20 L44 18 L40 22 Z" fill="#2a1a14"/>
        <path d="M18 20 C8 14 4 20 8 26" fill="none" stroke="#c86a3a" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M8 26 L5 24 L6 28 Z" fill="#f2e6d0"/>
      </g>
      <path d="M72 70 C76 64 82 66 80 72 C84 74 80 80 74 78 Z" fill="#7a8a5a" opacity=".7"/>
      <path d="M74 78 L74 86" stroke="#6a7a4a" stroke-width="1"/>
    `)
  },
  {
    id: "c04",
    title: "La Balena di Carta",
    family: "mare",
    palette: ["#2f6f7a","#e6dcc6","#1a3a42"],
    svg: svgCard("c04", CARD_TITLES["c04"], "#2f6670", "#163a40", (a)=>`
      <defs>
        <linearGradient id="${a}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dce8e6"/><stop offset="100%" stop-color="#7aa6ad"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}sky)"/>
      <g fill="none" stroke="#8a9a98" stroke-width=".4" opacity=".5">
        <path d="M10 20 L18 15 L26 20 L18 25 Z"/><path d="M18 15 L18 25"/>
        <path d="M75 30 L85 24 L95 32 L83 38 Z"/>
      </g>
      <path d="M15 58 C25 40 55 32 75 42 C85 48 88 58 82 64 C72 74 40 76 22 70 C12 66 10 64 15 58 Z" fill="#e8dcc8"/>
      <path d="M15 58 C25 40 55 32 75 42 L70 52 C55 46 35 50 25 62 Z" fill="#d6cbb8"/>
      <path d="M35 50 L45 60 L30 64 Z" fill="#efe6d2" opacity=".8"/>
      <path d="M50 44 L62 54 L48 60 Z" fill="#efe6d2" opacity=".7"/>
      <path d="M82 64 L94 56 L92 66 L96 74 L82 68 Z" fill="#ddd0b8"/>
      <circle cx="28%" cy="54%" r="1.8%" fill="#2a3a3a"/><circle cx="28.8%" cy="53.3%" r=".6%" fill="#fff"/>
      <path d="M20 60 Q24 64 30 62" fill="none" stroke="#8a8a7a" stroke-width=".6"/>
      <path d="M58 70 L54 86 L62 78 L66 90 L68 72" fill="none" stroke="#cfc5ad" stroke-width=".8"/>
      <g stroke="#b8a87a" stroke-width=".5" fill="none" opacity=".7">
        <line x1="50%" y1="44%" x2="50%" y2="30%"/>
        <path d="M50 30 L44 24 L50 18 L56 24 Z"/>
        <line x1="44%" y1="24%" x2="56%" y2="24%"/>
      </g>
      <ellipse cx="70%" cy="80%" rx="18%" ry="4%" fill="#5a8e96" opacity=".4"/>
    `)
  },
  {
    id: "c05",
    title: "Il Giardino dei Tasti",
    family: "musica",
    palette: ["#3f6a4a","#d9c27a","#2a2a24"],
    svg: svgCard("c05", CARD_TITLES["c05"], "#3a5e45", "#1f3326", (a)=>`
      <defs>
        <linearGradient id="${a}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4a7658"/><stop offset="100%" stop-color="#1a2e20"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}g)"/>
      <rect x="10%" y="55%" width="80%" height="28%" rx="2%" fill="#1a1a18" />
      <g>
        ${[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(i=>{
          const x=12+i*5.5; return `<rect x="${x}%" y="56%" width="4.8%" height="25%" rx=".5%" fill="#f3efe6" stroke="#ccc" stroke-width=".2"/>`;
        }).join('')}
        ${[0,1,3,4,5,7,8,10,11,12].map(i=>{
          const x=15.2+i*5.5; return `<rect x="${x}%" y="56%" width="3.2%" height="15%" rx=".4%" fill="#1e1e1c"/>`;
        }).join('')}
      </g>
      <g stroke="#7ab06a" stroke-width="1.2" fill="none" stroke-linecap="round">
        <path d="M25 56 C25 45 20 40 24 30"/><path d="M24 38 C18 34 16 36 18 40"/><path d="M24 32 C30 28 32 30 30 34"/>
        <path d="M50 56 C50 42 55 36 48 24"/><path d="M50 40 C44 36 42 38 44 42"/><path d="M49 30 C56 26 58 30 54 34"/><path d="M48 26 C42 22 44 18 48 18"/>
        <path d="M72 56 C72 46 76 42 70 32"/><path d="M72 42 C78 38 80 42 76 44"/><path d="M71 34 C64 30 62 34 66 36"/>
      </g>
      <g>
        <circle cx="24%" cy="26%" r="4%" fill="#e8a0b8" opacity=".9"/>
        <circle cx="24%" cy="26%" r="1.8%" fill="#f6d060"/>
        <circle cx="48%" cy="16%" r="4.5%" fill="#f0c4d0" opacity=".9"/>
        <circle cx="48%" cy="16%" r="2%" fill="#f6d060"/>
        <circle cx="70%" cy="28%" r="3.5%" fill="#e8a0b8" opacity=".85"/>
        <circle cx="70%" cy="28%" r="1.5%" fill="#f6d060"/>
        <circle cx="35%" cy="22%" r="2.5%" fill="#f2dce4" opacity=".8"/>
        <circle cx="60%" cy="20%" r="2.8%" fill="#f2dce4" opacity=".8"/>
      </g>
      <g fill="#d9c27a" opacity=".8">
        <path d="M82 40 C84 36 88 36 88 40 C88 44 84 48 84 48 C84 48 80 44 80 40 C80 36 82 36 82 40 Z" transform="scale(.7) translate(40,20)"/>
      </g>
      <circle cx="85%" cy="18%" r="6%" fill="#f6e8a0" opacity=".2"/>
    `)
  },
  {
    id: "c06",
    title: "Il Funambolo",
    family: "equilibrio",
    palette: ["#d8cfc0","#3a3a3a","#c46a4a"],
    svg: svgCard("c06", CARD_TITLES["c06"], "#d6cdc0", "#b8aea0", (a)=>`
      <defs>
        <linearGradient id="${a}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#efe8da"/><stop offset="100%" stop-color="#cfc5b4"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}sky)"/>
      <circle cx="75%" cy="25%" r="10%" fill="#e86a4a" opacity=".85"/>
      <g stroke="#8a847a" stroke-width=".4" fill="none" opacity=".6">
        <line x1="0" y1="30" x2="100" y2="30"/><line x1="0" y1="50" x2="100" y2="50"/><line x1="0" y1="70" x2="100" y2="70"/>
        <line x1="20" y1="0" x2="20" y2="100"/><line x1="40" y1="0" x2="40" y2="100"/><line x1="60" y1="0" x2="60" y2="100"/><line x1="80" y1="0" x2="80" y2="100"/>
      </g>
      <line x1="5%" y1="58%" x2="95%" y2="52%" stroke="#2a2a2a" stroke-width=".8"/>
      <path d="M50 52 L50 28" stroke="none"/>
      <g fill="#2a2a2a">
        <circle cx="50%" cy="38%" r="2.2%"/>
        <path d="M50 40 L48 52 L52 52 Z"/>
        <line x1="50%" y1="42%" x2="40%" y2="36%" stroke="#2a2a2a" stroke-width="1" stroke-linecap="round"/>
        <line x1="50%" y1="42%" x2="62%" y2="34%" stroke="#2a2a2a" stroke-width="1" stroke-linecap="round"/>
        <line x1="49%" y1="52%" x2="45%" y2="56%" stroke="#2a2a2a" stroke-width="1.1" stroke-linecap="round"/>
        <line x1="51%" y1="52%" x2="56%" y2="53%" stroke="#2a2a2a" stroke-width="1.1" stroke-linecap="round"/>
      </g>
      <path d="M38 35 Q50 28 64 33" fill="none" stroke="#2a2a2a" stroke-width=".7"/>
      <g fill="#3a6a7a" opacity=".5">
        <path d="M15 75 L20 65 L25 75 L20 85 Z"/>
        <path d="M75 78 L80 68 L85 78 L80 88 Z"/>
      </g>
      <rect x="8%" y="72%" width="10%" height="18%" fill="none" stroke="#5a5a5a" stroke-width=".6" opacity=".5"/>
      <rect x="78%" y="68%" width="12%" height="22%" fill="none" stroke="#5a5a5a" stroke-width=".6" opacity=".5"/>
    `)
  },
  {
    id: "c07",
    title: "La Chiave nel Bosco",
    family: "mistero",
    palette: ["#2a4a3a","#b89a5a","#1a2a1e"],
    svg: svgCard("c07", CARD_TITLES["c07"], "#243e32", "#14261e", (a)=>`
      <defs>
        <radialGradient id="${a}l" cx="50%" cy="55%" r="30%"><stop offset="0%" stop-color="#f2d88a" stop-opacity=".5"/><stop offset="100%" stop-color="#f2d88a" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="#1a2e22"/>
      <g fill="#223a2c">
        <path d="M5 100 L5 30 L15 45 L10 20 L22 40 L18 10 L30 38 L28 15 L40 42 L38 20 L50 45 L50 100 Z"/>
        <path d="M50 100 L50 45 L60 20 L62 42 L72 15 L70 38 L82 10 L78 40 L90 20 L85 45 L95 30 L95 100 Z"/>
      </g>
      <g fill="#16261c">
        <path d="M0 100 L0 50 L8 60 L15 40 L25 58 L35 35 L45 55 L55 35 L65 58 L75 40 L85 60 L92 50 L100 55 L100 100 Z"/>
      </g>
      <ellipse cx="50%" cy="60%" rx="22%" ry="18%" fill="url(#${a}l)"/>
      <g transform="translate(42,52) rotate(-20)">
        <circle cx="8" cy="8" r="7" fill="none" stroke="#e8c86a" stroke-width="2"/>
        <circle cx="8" cy="8" r="4" fill="none" stroke="#e8c86a" stroke-width=".8"/>
        <rect x="6.5" y="14" width="3" height="26" rx="1" fill="#d4b85a"/>
        <rect x="9" y="32" width="5" height="2.5" rx=".5" fill="#d4b85a"/>
        <rect x="9" y="36" width="4" height="2.5" rx=".5" fill="#d4b85a"/>
      </g>
      <g fill="#d8c070" opacity=".6">
        <circle cx="30%" cy="35%" r=".5%"/><circle cx="68%" cy="30%" r=".4%"/><circle cx="60%" cy="75%" r=".35%"/><circle cx="25%" cy="70%" r=".3%"/>
      </g>
      <path d="M35 85 Q50 80 65 85" fill="none" stroke="#6a8a5a" stroke-width=".5" opacity=".5"/>
      <ellipse cx="20%" cy="88%" rx="6%" ry="2%" fill="#3a5a3a" opacity=".6"/>
      <ellipse cx="78%" cy="90%" rx="7%" ry="2.5%" fill="#3a5a3a" opacity=".5"/>
    `)
  },
  {
    id: "c08",
    title: "La Luna Pescatrice",
    family: "notte",
    palette: ["#1a2a4a","#f0e4b8","#6a8ab0"],
    svg: svgCard("c08", CARD_TITLES["c08"], "#182848", "#0e1830", (a)=>`
      <defs>
        <radialGradient id="${a}moon" cx="40%" cy="35%" r="60%"><stop offset="0%" stop-color="#fff8d8"/><stop offset="100%" stop-color="#e8d090"/></radialGradient>
        <linearGradient id="${a}water" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#243860"/><stop offset="100%" stop-color="#0e1830"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="#121e38"/>
      <g fill="#f4eab8">
        <circle cx="12%" cy="15%" r=".35%"/><circle cx="85%" cy="12%" r=".4%"/><circle cx="78%" cy="28%" r=".25%"/><circle cx="20%" cy="32%" r=".3%"/><circle cx="90%" cy="45%" r=".3%"/><circle cx="6%" cy="50%" r=".25%"/>
        <circle cx="60%" cy="10%" r=".35%"/><circle cx="35%" cy="8%" r=".2%"/>
      </g>
      <circle cx="52%" cy="32%" r="14%" fill="url(#${a}moon)"/>
      <circle cx="58%" cy="28%" r="11%" fill="#182848"/>
      <path d="M52 46 C52 46 54 58 50 65" fill="none" stroke="#d8c87a" stroke-width=".6"/>
      <path d="M50 65 L46 72 M50 65 L54 72" fill="none" stroke="#d8c87a" stroke-width=".5"/>
      <path d="M50 58 L58 52" fill="none" stroke="#d8c87a" stroke-width=".5"/>
      <line x1="58%" y1="52%" x2="72%" y2="62%" stroke="#d8c87a" stroke-width=".4"/>
      <path d="M72 62 L70 66 L74 66 Z" fill="none" stroke="#f0d878" stroke-width=".5"/>
      <rect x="0" y="72%" width="100%" height="28%" fill="url(#${a}water)"/>
      <ellipse cx="52%" cy="80%" rx="12%" ry="3%" fill="#f0e4a0" opacity=".15"/>
      <path d="M0 78 Q20 76 40 78 T80 78 T100 78" fill="none" stroke="#6a8ab0" stroke-width=".4" opacity=".5"/>
      <path d="M0 84 Q25 82 50 84 T100 84" fill="none" stroke="#6a8ab0" stroke-width=".3" opacity=".4"/>
      <path d="M10 90 L18 90 L16 94 L12 94 Z" fill="#2a3a50" opacity=".8"/>
    `)
  },
  {
    id: "c09",
    title: "Il Tempio del Vento",
    family: "viaggio",
    palette: ["#c8b090","#8a7a6a","#e8dcc8"],
    svg: svgCard("c09", CARD_TITLES["c09"], "#d4c4a8", "#a89880", (a)=>`
      <defs>
        <linearGradient id="${a}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8dcc8"/><stop offset="100%" stop-color="#b8a890"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}sky)"/>
      <g fill="none" stroke="#9a8e80" stroke-width=".7" opacity=".7">
        <path d="M15 35 Q35 30 55 35 Q75 40 90 32"/>
        <path d="M10 45 Q30 38 50 44 Q70 50 95 42"/>
        <path d="M12 55 Q32 50 52 54 Q72 58 88 52"/>
      </g>
      <g transform="translate(50,72)">
        <path d="M-25 10 L0 -35 L25 10 Z" fill="#d8ccb8" stroke="#a09080" stroke-width=".5"/>
        <path d="M-18 10 L0 -25 L18 10 Z" fill="#cfc0a8"/>
        <rect x="-8" y="-5" width="16" height="15" fill="#8a7a68"/>
        <rect x="-2" y="2" width="4" height="8" fill="#5a4a3a"/>
        <line x1="0" y1="-35" x2="0" y2="10" stroke="#b0a090" stroke-width=".5"/>
        <g stroke="#a09080" stroke-width=".4">
          <line x1="-12" y1="2" x2="-12" y2="10"/><line x1="-6" y1="-8" x2="-6" y2="10"/>
          <line x1="6" y1="-8" x2="6" y2="10"/><line x1="12" y1="2" x2="12" y2="10"/>
        </g>
      </g>
      <g fill="#efe6d4" opacity=".7">
        <path d="M20 25 Q25 20 30 25 Q35 30 30 32 Q25 34 20 30 Z"/>
        <path d="M70 18 Q78 12 84 18 Q88 26 82 30 Q74 32 68 26 Z"/>
      </g>
      <path d="M60 60 Q65 55 62 50 Q68 52 70 48" fill="none" stroke="#8a7a6a" stroke-width=".6"/>
      <ellipse cx="50%" cy="88%" rx="35%" ry="5%" fill="#b8a890" opacity=".4"/>
    `)
  },
  {
    id: "c10",
    title: "Il Pesce-Città",
    family: "mondo",
    palette: ["#4a7a8a","#e8d4a0","#2a4a58"],
    svg: svgCard("c10", CARD_TITLES["c10"], "#3e6f82", "#1e3f4e", (a)=>`
      <defs>
        <linearGradient id="${a}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5a90a2"/><stop offset="100%" stop-color="#1e4555"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}w)"/>
      <g opacity=".25" stroke="#d0e8f0" stroke-width=".3" fill="none">
        <circle cx="20%" cy="20%" r="8%"/><circle cx="20%" cy="20%" r="12%"/>
        <circle cx="80%" cy="70%" r="10%"/><circle cx="80%" cy="70%" r="15%"/>
      </g>
      <path d="M18 55 C25 35 60 28 78 45 C86 52 86 60 78 66 C62 78 30 78 18 65 Z" fill="#d8c898"/>
      <path d="M78 55 L95 42 L92 56 L98 68 L78 62 Z" fill="#c8b888"/>
      <path d="M40 38 L44 22 L52 36 Z" fill="#cfc090"/>
      <circle cx="30%" cy="52%" r="2.5%" fill="#2a3a3a"/><circle cx="30.8%" cy="51.2%" r=".8%" fill="#fff"/>
      <g fill="#8a7a5a">
        <rect x="40%" y="44%" width="4%" height="10%"/>
        <path d="M40 44 L42 38 L44 44 Z"/>
        <rect x="48%" y="40%" width="5%" height="14%"/>
        <path d="M48 40 L50.5 32 L53 40 Z"/>
        <rect x="56%" y="44%" width="3.5%" height="10%"/>
        <path d="M56 44 L57.8 37 L59.5 44 Z"/>
        <rect x="62%" y="48%" width="3%" height="6%"/>
        <path d="M62 48 L63.5 42 L65 48 Z"/>
      </g>
      <g fill="#f2e0a0" opacity=".8">
        <rect x="41%" y="48%" width="1%" height="1.5%"/><rect x="49%" y="46%" width="1%" height="1.5%"/><rect x="51%" y="46%" width="1%" height="1.5%"/><rect x="57%" y="48%" width="1%" height="1.5%"/>
      </g>
      <path d="M10 75 Q25 72 40 76 T70 74 T95 78" fill="none" stroke="#a8d0da" stroke-width=".5" opacity=".5"/>
      <g fill="#a8d8c8" opacity=".35">
        <circle cx="15%" cy="80%" r="1.5%"/><circle cx="85%" cy="25%" r="1%"/><circle cx="70%" cy="82%" r="1.2%"/>
      </g>
    `)
  },
  {
    id: "c11",
    title: "La Porta nel Deserto",
    family: "soglia",
    palette: ["#d4a86a","#7a5a40","#f0e0c8"],
    svg: svgCard("c11", CARD_TITLES["c11"], "#ddb878", "#b08050", (a)=>`
      <defs>
        <linearGradient id="${a}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f0dcc0"/><stop offset="60%" stop-color="#e8c088"/><stop offset="100%" stop-color="#d4a060"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}sky)"/>
      <ellipse cx="78%" cy="22%" rx="6%" ry="6%" fill="#f4a060" opacity=".7"/>
      <path d="M0 70 Q20 65 40 72 Q60 62 80 68 Q90 72 100 68 L100 100 L0 100 Z" fill="#d8a86a"/>
      <path d="M0 80 Q25 76 50 82 Q75 74 100 80 L100 100 L0 100 Z" fill="#c99858"/>
      <g transform="translate(50,68)">
        <rect x="-14" y="-30" width="28" height="38" fill="#7a5a42" rx="1"/>
        <rect x="-12" y="-28" width="24" height="34" fill="#6a4a34"/>
        <path d="M-12 -28 L0 -40 L12 -28 Z" fill="#7a5a42"/>
        <path d="M-10 -28 L0 -37 L10 -28 Z" fill="#5a7a8a"/>
        <rect x="-4" y="-6" width="8" height="14" rx="4" fill="#c8b090"/>
        <circle cx="2.5" cy="2" r="1" fill="#8a6a40"/>
        <path d="M-9 -18 L-9 -8 M-3 -22 L-3 -8 M3 -22 L3 -8 M9 -18 L9 -8" stroke="#8a6a50" stroke-width=".6"/>
      </g>
      <g stroke="#8a7058" stroke-width=".5" fill="none" opacity=".5">
        <path d="M20 88 L28 82 M75 90 L82 84"/>
      </g>
      <path d="M15 55 Q18 50 16 45" fill="none" stroke="#9a8060" stroke-width=".6"/>
      <ellipse cx="15%" cy="58%" rx="3%" ry="1.5%" fill="#8a9a5a" opacity=".5"/>
    `)
  },
  {
    id: "c12",
    title: "L'Orchestra degli Alberi",
    family: "natura",
    palette: ["#5a7a5a","#c8a86a","#2a3a2a"],
    svg: svgCard("c12", CARD_TITLES["c12"], "#4f7052", "#2a3e2e", (a)=>`
      <defs>
        <linearGradient id="${a}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d8dcc8"/><stop offset="100%" stop-color="#8aaa88"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}sky)"/>
      <ellipse cx="50%" cy="85%" rx="45%" ry="10%" fill="#6a8a60" opacity=".5"/>
      <g>
        <rect x="18%" y="45%" width="5%" height="40%" fill="#6a5038"/>
        <ellipse cx="20.5%" cy="38%" rx="12%" ry="16%" fill="#5a7a50"/>
        <ellipse cx="20.5%" cy="32%" rx="9%" ry="10%" fill="#6a8a5a"/>
        <rect x="46%" y="40%" width="6%" height="45%" fill="#5e4630"/>
        <ellipse cx="49%" cy="32%" rx="14%" ry="18%" fill="#4f6f48"/>
        <ellipse cx="49%" cy="26%" rx="10%" ry="11%" fill="#648a5a"/>
        <rect x="74%" y="48%" width="4.5%" height="37%" fill="#6a5038"/>
        <ellipse cx="76%" cy="42%" rx="11%" ry="14%" fill="#587a50"/>
        <ellipse cx="76%" cy="36%" rx="8%" ry="9%" fill="#6e8e60"/>
      </g>
      <g stroke="#d8c88a" stroke-width=".7" fill="none" opacity=".8">
        <path d="M20 30 Q30 25 38 32"/><path d="M60 28 Q70 22 76 30"/>
        <path d="M30 55 Q50 48 68 55"/>
      </g>
      <g fill="#d8c88a" opacity=".85">
        <circle cx="30%" cy="24%" r="1.2%"/><circle cx="38%" cy="32%" r="1.2%"/><line x1="30%" y1="24%" x2="30%" y2="30%" stroke="#d8c88a" stroke-width=".4"/>
        <circle cx="60%" cy="22%" r="1.2%"/><circle cx="68%" cy="28%" r="1.2%"/><line x1="60%" y1="22%" x2="60%" y2="28%" stroke="#d8c88a" stroke-width=".4"/>
        <circle cx="42%" cy="48%" r="1%"/><circle cx="50%" cy="46%" r="1%"/><circle cx="58%" cy="48%" r="1%"/>
      </g>
      <g fill="#e8b0a0" opacity=".7">
        <circle cx="14%" cy="45%" r="1.5%"/><circle cx="26%" cy="50%" r="1.2%"/><circle cx="55%" cy="42%" r="1.4%"/><circle cx="82%" cy="50%" r="1.3%"/>
      </g>
      <path d="M8 85 Q15 80 18 85 Q21 90 18 92 Q12 92 8 88 Z" fill="#8a6a50" opacity=".6"/>
      <path d="M85 88 Q90 84 94 88 Q96 93 92 95 Q86 94 85 90 Z" fill="#8a6a50" opacity=".5"/>
    `)
  },
  {
    id: "c13",
    title: "Lo Specchio del Cielo",
    family: "riflesso",
    palette: ["#7aa0b8","#e8dcc8","#4a6a80"],
    svg: svgCard("c13", CARD_TITLES["c13"], "#8ab0c4", "#587a90", (a)=>`
      <defs>
        <linearGradient id="${a}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c8dce8"/><stop offset="50%" stop-color="#8eb4c8"/><stop offset="50%" stop-color="#7aa4b8"/><stop offset="100%" stop-color="#4a6a80"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}sky)"/>
      <line x1="0" y1="52%" x2="100%" y2="52%" stroke="#d8e8f0" stroke-width=".5" opacity=".8"/>
      <g opacity=".9">
        <ellipse cx="35%" cy="30%" rx="14%" ry="7%" fill="#f2f4f6"/>
        <ellipse cx="65%" cy="24%" rx="10%" ry="5%" fill="#f6f6f8"/>
        <ellipse cx="75%" cy="36%" rx="8%" ry="4%" fill="#eef2f4"/>
      </g>
      <g opacity=".35" transform="translate(0,104) scale(1,-1)">
        <ellipse cx="35%" cy="30%" rx="14%" ry="7%" fill="#f2f4f6"/>
        <ellipse cx="65%" cy="24%" rx="10%" ry="5%" fill="#f6f6f8"/>
        <ellipse cx="75%" cy="36%" rx="8%" ry="4%" fill="#eef2f4"/>
      </g>
      <path d="M30 52 L42 20 L54 52 Z" fill="#6a7a88" opacity=".8"/>
      <path d="M60 52 L72 28 L84 52 Z" fill="#5a6e7c" opacity=.7/>
      <g opacity=".25" transform="translate(0,104) scale(1,-1)">
        <path d="M30 52 L42 20 L54 52 Z" fill="#6a7a88"/>
        <path d="M60 52 L72 28 L84 52 Z" fill="#5a6e7c"/>
      </g>
      <circle cx="20%" cy="25%" r="4%" fill="#f4e8a0" opacity=".8"/>
      <ellipse cx="20%" cy="79%" rx="4%" ry="1.5%" fill="#f4e8a0" opacity=.25/>
      <g stroke="#d0e4ee" stroke-width=".3" fill="none" opacity=".5">
        <path d="M10 60 Q30 58 50 60 T90 60"/>
        <path d="M5 70 Q25 68 45 70 T85 70 T100 70"/>
        <path d="M0 82 Q20 80 40 82 T80 82 T100 82"/>
      </g>
      <path d="M48 52 L50 40 L52 52 L50 64 Z" fill="#e8dcc8" opacity=".5"/>
    `)
  },
  {
    id: "c14",
    title: "Il Mercante di Stelle",
    family: "meraviglia",
    palette: ["#2a2848","#d4a85a","#8a6a9a"],
    svg: svgCard("c14", CARD_TITLES["c14"], "#2a2648", "#181630", (a)=>`
      <defs>
        <radialGradient id="${a}glow" cx="50%" cy="45%" r="35%"><stop offset="0%" stop-color="#f0d070" stop-opacity=".35"/><stop offset="100%" stop-color="#f0d070" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="#1e1a3a"/>
      <g fill="#f4e8b0">
        ${[[10,15,.4],[85,18,.35],[15,75,.3],[90,70,.35],[75,85,.25],[25,10,.3],[60,8,.2],[92,40,.3],[6,45,.25]].map(([x,y,r])=>`<circle cx="${x}%" cy="${y}%" r="${r}%"/>`).join('')}
      </g>
      <ellipse cx="50%" cy="50%" rx="30%" ry="25%" fill="url(#${a}glow)"/>
      <path d="M30 70 L25 85 L75 85 L70 70 Z" fill="#5a3a2a"/>
      <path d="M28 70 L72 70 L75 66 L25 66 Z" fill="#7a5a42"/>
      <g transform="translate(50,45)">
        <path d="M0 -18 L4 -6 L16 -6 L6 2 L10 14 L0 6 L-10 14 L-6 2 L-16 -6 L-4 -6 Z" fill="#f0d070"/>
        <path d="M0 -10 L2 -4 L8 -4 L3 0 L5 6 L0 2 L-5 6 L-3 0 L-8 -4 L-2 -4 Z" fill="#fff4b0"/>
      </g>
      <g fill="#e8c86a">
        <path d="M32 58 L34 53 L36 58 L34 63 Z"/><path d="M64 60 L66 55 L68 60 L66 65 Z"/>
        <path d="M40 75 L42 71 L44 75 L42 79 Z" opacity=".7"/>
      </g>
      <path d="M55 75 L60 55 L65 75" fill="none" stroke="#8a7a9a" stroke-width=".5"/>
      <circle cx="60%" cy="53%" r="2.5%" fill="none" stroke="#a890b8" stroke-width=".5"/>
      <g fill="#c8a0d8" opacity=".5">
        <circle cx="22%" cy="60%" r="3%" /><circle cx="22%" cy="60%" r="1.5%" fill="#e8d0f0"/>
      </g>
      <path d="M45 35 Q50 28 55 35" fill="none" stroke="#d4a85a" stroke-width=".5" opacity=".6"/>
    `)
  },
  {
    id: "c15",
    title: "Il Ponte delle Maschere",
    family: "teatro",
    palette: ["#7a4a4a","#e8d0a0","#3a2a2a"],
    svg: svgCard("c15", CARD_TITLES["c15"], "#6a3e42", "#3a2024", (a)=>`
      <defs>
        <linearGradient id="${a}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a06868"/><stop offset="100%" stop-color="#4a2830"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}sky)"/>
      <ellipse cx="30%" cy="20%" rx="15%" ry="6%" fill="#d8a0a0" opacity=".2"/>
      <path d="M0 65 Q25 55 50 60 Q75 65 100 58 L100 100 L0 100 Z" fill="#2e3a3a" opacity=".7"/>
      <path d="M5 72 Q50 45 95 72" fill="none" stroke="#c8a87a" stroke-width="2.5"/>
      <path d="M5 72 L5 90 M25 60 L25 90 M50 56 L50 90 M75 60 L75 90 M95 72 L95 90" stroke="#c8a87a" stroke-width="1.5"/>
      <g stroke="#c8a87a" stroke-width=".6" fill="none">
        <line x1="5%" y1="75%" x2="25%" y2="63%"/><line x1="25%" y1="63%" x2="50%" y2="59%"/>
        <line x1="50%" y1="59%" x2="75%" y2="63%"/><line x1="75%" y1="63%" x2="95%" y2="75%"/>
      </g>
      <g transform="translate(28,38)">
        <path d="M0 0 C0 -10 8 -16 16 -16 C24 -16 32 -10 32 0 C32 12 24 20 16 24 C8 20 0 12 0 0 Z" fill="#f0e4cc"/>
        <path d="M6 0 Q10 -4 14 0" fill="none" stroke="#3a2a2a" stroke-width="1"/><path d="M18 0 Q22 -4 26 0" fill="none" stroke="#3a2a2a" stroke-width="1"/>
        <path d="M10 10 Q16 16 22 10" fill="none" stroke="#3a2a2a" stroke-width="1"/>
        <circle cx="10" cy="2" r="1.5" fill="#3a2a2a"/><circle cx="22" cy="2" r="1.5" fill="#3a2a2a"/>
      </g>
      <g transform="translate(58,34)">
        <path d="M0 0 C0 -10 8 -16 16 -16 C24 -16 32 -10 32 0 C32 12 24 20 16 24 C8 20 0 12 0 0 Z" fill="#e8d4b0"/>
        <path d="M6 -2 Q10 2 14 -2" fill="none" stroke="#3a2a2a" stroke-width="1"/><path d="M18 -2 Q22 2 26 -2" fill="none" stroke="#3a2a2a" stroke-width="1"/>
        <path d="M10 12 Q16 8 22 12" fill="none" stroke="#3a2a2a" stroke-width="1"/>
        <path d="M7 4 Q10 6 13 4" fill="none" stroke="#6a8a9a" stroke-width=".7"/>
        <path d="M19 4 Q22 6 25 4" fill="none" stroke="#6a8a9a" stroke-width=".7"/>
      </g>
      <path d="M44 56 L50 48 L56 56" fill="none" stroke="#d4a85a" stroke-width=".6" opacity=".7"/>
    `)
  },
  {
    id: "c16",
    title: "La Radice del Mondo",
    family: "origine",
    palette: ["#5a4a3a","#8ab06a","#d4c8a0"],
    svg: svgCard("c16", CARD_TITLES["c16"], "#6a5a44", "#3e3228", (a)=>`
      <defs>
        <linearGradient id="${a}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c8d8e0"/><stop offset="45%" stop-color="#a8c0a8"/><stop offset="45%" stop-color="#7a6a52"/><stop offset="100%" stop-color="#3e3228"/></linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#${a}sky)"/>
      <line x1="0" y1="45%" x2="100%" y2="45%" stroke="#8a9a78" stroke-width=".8"/>
      <g fill="#6a8a58">
        <ellipse cx="50%" cy="28%" rx="22%" ry="16%"/>
        <ellipse cx="38%" cy="32%" rx="14%" ry="12%"/>
        <ellipse cx="62%" cy="32%" rx="14%" ry="12%"/>
        <ellipse cx="50%" cy="20%" rx="12%" ry="10%" fill="#7a9a62"/>
      </g>
      <rect x="47%" y="32%" width="6%" height="14%" fill="#6a5040"/>
      <g stroke="#8a7060" stroke-width="1.5" fill="none" stroke-linecap="round">
        <path d="M50 46 C50 58 45 65 38 78"/>
        <path d="M50 46 C50 60 55 68 62 80"/>
        <path d="M50 52 C45 58 35 60 25 68"/>
        <path d="M50 52 C55 58 65 60 75 70"/>
        <path d="M50 60 C48 70 42 75 45 88"/>
        <path d="M50 60 C52 72 58 78 55 90"/>
        <path d="M42 68 C35 72 30 78 28 85"/>
        <path d="M58 70 C65 74 72 80 74 88"/>
      </g>
      <g fill="#d4c8a0" opacity=".7">
        <circle cx="38%" cy="78%" r="2.5%"/><circle cx="62%" cy="80%" r="2%"/><circle cx="50%" cy="88%" r="2.8%"/>
        <circle cx="28%" cy="85%" r="1.8%"/><circle cx="74%" cy="88%" r="1.8%"/>
      </g>
      <g fill="#f0e8c8" opacity=".4">
        <circle cx="25%" cy="15%" r="1%"/><circle cx="75%" cy="18%" r=".8%"/><circle cx="60%" cy="10%" r=".7%"/>
      </g>
      <ellipse cx="50%" cy="45%" rx="30%" ry="2%" fill="#7a8a60" opacity=".4"/>
    `)
  }
];

function svgCard(id, title, c1, c2, contentFn){
  const a = id.replace(/[^a-z0-9]/gi,'');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150" role="img" aria-label="Carta ${escapeXml(title)}">
  <defs>
    <linearGradient id="${a}bg" x1="0" y1="0" x2=".3" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <clipPath id="${a}clip"><rect x="6" y="8" width="88" height="118" rx="3"/></clipPath>
  </defs>
  <rect x="2" y="2" width="96" height="146" rx="5" fill="#f3ecdf"/>
  <rect x="3.5" y="3.5" width="93" height="143" rx="4" fill="none" stroke="#b8924a" stroke-width=".8"/>
  <rect x="5.5" y="5.5" width="89" height="139" rx="3.2" fill="none" stroke="#b8924a" stroke-width=".3" opacity=".7"/>
  <g clip-path="url(#${a}clip)">
    <rect x="6" y="8" width="88" height="118" fill="url(#${a}bg)"/>
    ${contentFn(a)}
    <rect x="6" y="8" width="88" height="118" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
  </g>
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
