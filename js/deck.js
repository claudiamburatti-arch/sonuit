/**
 * Sonuit deck - 52 pictorial cards.
 * Cards carry only author and (when known) year; no titles or descriptions
 * that could influence players. Cards are horizontal: the deck browser
 * (browseSvg) shows only the artwork, while in-game cards (svg) show the
 * artwork alongside the Sonuit back (assets/img/dorso.jpg).
 *
 * Cards c01-c26 and c35-c39 use images provided for the educational project.
 * Cards c27-c34 and c40-c52 are verified public domain / CC0 works; full credits
 * (with artwork titles and sources) are in SONUIT_CREDITS and shown
 * only in the credits section of mazzo.html.
 */
const SONUIT_BACK = "assets/img/dorso.jpg";
// Real pixel dimensions of each card image (for uncropped framing in the deck modal).
const CARD_IMG_DIMS = {
  "c01": [720, 534],
  "c02": [514, 720],
  "c03": [720, 589],
  "c04": [720, 598],
  "c05": [720, 476],
  "c06": [720, 558],
  "c07": [720, 471],
  "c08": [720, 481],
  "c09": [720, 484],
  "c10": [720, 362],
  "c11": [720, 425],
  "c12": [720, 567],
  "c13": [557, 720],
  "c14": [720, 546],
  "c15": [720, 546],
  "c16": [509, 720],
  "c17": [720, 527],
  "c18": [720, 720],
  "c19": [521, 720],
  "c20": [720, 433],
  "c21": [720, 537],
  "c22": [720, 325],
  "c23": [720, 720],
  "c24": [720, 435],
  "c25": [720, 334],
  "c26": [720, 553],
  "c27": [720, 676],
  "c28": [720, 476],
  "c29": [720, 483],
  "c30": [720, 596],
  "c31": [720, 600],
  "c32": [720, 505],
  "c33": [720, 546],
  "c34": [642, 720],
  "c35": [463, 720],
  "c36": [720, 634],
  "c37": [720, 535],
  "c38": [720, 529],
  "c39": [720, 530],
  "c40": [720, 507],
  "c41": [720, 537],
  "c42": [720, 539],
  "c43": [720, 483],
  "c44": [720, 719],
  "c45": [720, 584],
  "c46": [710, 720],
  "c47": [538, 720],
  "c48": [719, 720],
  "c49": [720, 640],
  "c50": [577, 720],
  "c51": [530, 720],
  "c52": [508, 720]
};


const SONUIT_CARDS = [
  {
    id: "c01",
    author: "J. M. W. Turner",
    year: "1844",
    title: "J. M. W. Turner, 1844",
    image: "assets/cards/c01.jpg",
    svg: photoCard("c01", "J. M. W. Turner", "1844", "assets/cards/c01.jpg"),
    browseSvg: photoCardBrowse("c01", "J. M. W. Turner", "1844", "assets/cards/c01.jpg"),
    full: photoCardFull("c01", "J. M. W. Turner", "1844", "assets/cards/c01.jpg")
  },
  {
    id: "c02",
    author: "Albert Bierstadt",
    year: "",
    title: "Albert Bierstadt",
    image: "assets/cards/c02.jpg",
    svg: photoCard("c02", "Albert Bierstadt", "", "assets/cards/c02.jpg"),
    browseSvg: photoCardBrowse("c02", "Albert Bierstadt", "", "assets/cards/c02.jpg"),
    full: photoCardFull("c02", "Albert Bierstadt", "", "assets/cards/c02.jpg")
  },
  {
    id: "c03",
    author: "Cy Twombly",
    year: "1970",
    title: "Cy Twombly, 1970",
    image: "assets/cards/c03.jpg",
    svg: photoCard("c03", "Cy Twombly", "1970", "assets/cards/c03.jpg"),
    browseSvg: photoCardBrowse("c03", "Cy Twombly", "1970", "assets/cards/c03.jpg"),
    full: photoCardFull("c03", "Cy Twombly", "1970", "assets/cards/c03.jpg")
  },
  {
    id: "c04",
    author: "Cuno Amiet",
    year: "",
    title: "Cuno Amiet",
    image: "assets/cards/c04.jpg",
    svg: photoCard("c04", "Cuno Amiet", "", "assets/cards/c04.jpg"),
    browseSvg: photoCardBrowse("c04", "Cuno Amiet", "", "assets/cards/c04.jpg"),
    full: photoCardFull("c04", "Cuno Amiet", "", "assets/cards/c04.jpg")
  },
  {
    id: "c05",
    author: "Frank Wilbert Stokes",
    year: "",
    title: "Frank Wilbert Stokes",
    image: "assets/cards/c05.jpg",
    svg: photoCard("c05", "Frank Wilbert Stokes", "", "assets/cards/c05.jpg"),
    browseSvg: photoCardBrowse("c05", "Frank Wilbert Stokes", "", "assets/cards/c05.jpg"),
    full: photoCardFull("c05", "Frank Wilbert Stokes", "", "assets/cards/c05.jpg")
  },
  {
    id: "c06",
    author: "Caravaggio",
    year: "c. 1595",
    title: "Caravaggio, c. 1595",
    image: "assets/cards/c06.jpg",
    svg: photoCard("c06", "Caravaggio", "c. 1595", "assets/cards/c06.jpg"),
    browseSvg: photoCardBrowse("c06", "Caravaggio", "c. 1595", "assets/cards/c06.jpg"),
    full: photoCardFull("c06", "Caravaggio", "c. 1595", "assets/cards/c06.jpg")
  },
  {
    id: "c07",
    author: "Frank Wilbert Stokes",
    year: "",
    title: "Frank Wilbert Stokes",
    image: "assets/cards/c07.jpg",
    svg: photoCard("c07", "Frank Wilbert Stokes", "", "assets/cards/c07.jpg"),
    browseSvg: photoCardBrowse("c07", "Frank Wilbert Stokes", "", "assets/cards/c07.jpg"),
    full: photoCardFull("c07", "Frank Wilbert Stokes", "", "assets/cards/c07.jpg")
  },
  {
    id: "c08",
    author: "Frank Wilbert Stokes",
    year: "",
    title: "Frank Wilbert Stokes",
    image: "assets/cards/c08.jpg",
    svg: photoCard("c08", "Frank Wilbert Stokes", "", "assets/cards/c08.jpg"),
    browseSvg: photoCardBrowse("c08", "Frank Wilbert Stokes", "", "assets/cards/c08.jpg"),
    full: photoCardFull("c08", "Frank Wilbert Stokes", "", "assets/cards/c08.jpg")
  },
  {
    id: "c09",
    author: "Frederic Edwin Church",
    year: "1865",
    title: "Frederic Edwin Church, 1865",
    image: "assets/cards/c09.jpg",
    svg: photoCard("c09", "Frederic Edwin Church", "1865", "assets/cards/c09.jpg"),
    browseSvg: photoCardBrowse("c09", "Frederic Edwin Church", "1865", "assets/cards/c09.jpg"),
    full: photoCardFull("c09", "Frederic Edwin Church", "1865", "assets/cards/c09.jpg")
  },
  {
    id: "c10",
    author: "Chen Rong",
    year: "1244",
    title: "Chen Rong, 1244",
    image: "assets/cards/c10.jpg",
    svg: photoCard("c10", "Chen Rong", "1244", "assets/cards/c10.jpg"),
    browseSvg: photoCardBrowse("c10", "Chen Rong", "1244", "assets/cards/c10.jpg"),
    full: photoCardFull("c10", "Chen Rong", "1244", "assets/cards/c10.jpg")
  },
  {
    id: "c11",
    author: "Frederic Edwin Church",
    year: "1865",
    title: "Frederic Edwin Church, 1865",
    image: "assets/cards/c11.jpg",
    svg: photoCard("c11", "Frederic Edwin Church", "1865", "assets/cards/c11.jpg"),
    browseSvg: photoCardBrowse("c11", "Frederic Edwin Church", "1865", "assets/cards/c11.jpg"),
    full: photoCardFull("c11", "Frederic Edwin Church", "1865", "assets/cards/c11.jpg")
  },
  {
    id: "c12",
    author: "Frank Wilbert Stokes",
    year: "",
    title: "Frank Wilbert Stokes",
    image: "assets/cards/c12.jpg",
    svg: photoCard("c12", "Frank Wilbert Stokes", "", "assets/cards/c12.jpg"),
    browseSvg: photoCardBrowse("c12", "Frank Wilbert Stokes", "", "assets/cards/c12.jpg"),
    full: photoCardFull("c12", "Frank Wilbert Stokes", "", "assets/cards/c12.jpg")
  },
  {
    id: "c13",
    author: "Harald Sohlberg",
    year: "1893",
    title: "Harald Sohlberg, 1893",
    image: "assets/cards/c13.jpg",
    svg: photoCard("c13", "Harald Sohlberg", "1893", "assets/cards/c13.jpg"),
    browseSvg: photoCardBrowse("c13", "Harald Sohlberg", "1893", "assets/cards/c13.jpg"),
    full: photoCardFull("c13", "Harald Sohlberg", "1893", "assets/cards/c13.jpg")
  },
  {
    id: "c14",
    author: "John William Beatty",
    year: "",
    title: "John William Beatty",
    image: "assets/cards/c14.jpg",
    svg: photoCard("c14", "John William Beatty", "", "assets/cards/c14.jpg"),
    browseSvg: photoCardBrowse("c14", "John William Beatty", "", "assets/cards/c14.jpg"),
    full: photoCardFull("c14", "John William Beatty", "", "assets/cards/c14.jpg")
  },
  {
    id: "c15",
    author: "James Dickson Innes",
    year: "1913",
    title: "James Dickson Innes, 1913",
    image: "assets/cards/c15.jpg",
    svg: photoCard("c15", "James Dickson Innes", "1913", "assets/cards/c15.jpg"),
    browseSvg: photoCardBrowse("c15", "James Dickson Innes", "1913", "assets/cards/c15.jpg"),
    full: photoCardFull("c15", "James Dickson Innes", "1913", "assets/cards/c15.jpg")
  },
  {
    id: "c16",
    author: "Joseph P. Knight",
    year: "",
    title: "Joseph P. Knight",
    image: "assets/cards/c16.jpg",
    svg: photoCard("c16", "Joseph P. Knight", "", "assets/cards/c16.jpg"),
    browseSvg: photoCardBrowse("c16", "Joseph P. Knight", "", "assets/cards/c16.jpg"),
    full: photoCardFull("c16", "Joseph P. Knight", "", "assets/cards/c16.jpg")
  },
  {
    id: "c17",
    author: "Arkhip Kuindzhi",
    year: "1898–1908",
    title: "Arkhip Kuindzhi, 1898–1908",
    image: "assets/cards/c17.jpg",
    svg: photoCard("c17", "Arkhip Kuindzhi", "1898–1908", "assets/cards/c17.jpg"),
    browseSvg: photoCardBrowse("c17", "Arkhip Kuindzhi", "1898–1908", "assets/cards/c17.jpg"),
    full: photoCardFull("c17", "Arkhip Kuindzhi", "1898–1908", "assets/cards/c17.jpg")
  },
  {
    id: "c18",
    author: "Mary Newcomb",
    year: "",
    title: "Mary Newcomb",
    image: "assets/cards/c18.jpg",
    svg: photoCard("c18", "Mary Newcomb", "", "assets/cards/c18.jpg"),
    browseSvg: photoCardBrowse("c18", "Mary Newcomb", "", "assets/cards/c18.jpg"),
    full: photoCardFull("c18", "Mary Newcomb", "", "assets/cards/c18.jpg")
  },
  {
    id: "c19",
    author: "Per Tellander",
    year: "",
    title: "Per Tellander",
    image: "assets/cards/c19.jpg",
    svg: photoCard("c19", "Per Tellander", "", "assets/cards/c19.jpg"),
    browseSvg: photoCardBrowse("c19", "Per Tellander", "", "assets/cards/c19.jpg"),
    full: photoCardFull("c19", "Per Tellander", "", "assets/cards/c19.jpg")
  },
  {
    id: "c20",
    author: "Frederic Edwin Church",
    year: "1865",
    title: "Frederic Edwin Church, 1865",
    image: "assets/cards/c20.jpg",
    svg: photoCard("c20", "Frederic Edwin Church", "1865", "assets/cards/c20.jpg"),
    browseSvg: photoCardBrowse("c20", "Frederic Edwin Church", "1865", "assets/cards/c20.jpg"),
    full: photoCardFull("c20", "Frederic Edwin Church", "1865", "assets/cards/c20.jpg")
  },
  {
    id: "c21",
    author: "J. M. W. Turner",
    year: "c. 1840",
    title: "J. M. W. Turner, c. 1840",
    image: "assets/cards/c21.jpg",
    svg: photoCard("c21", "J. M. W. Turner", "c. 1840", "assets/cards/c21.jpg"),
    browseSvg: photoCardBrowse("c21", "J. M. W. Turner", "c. 1840", "assets/cards/c21.jpg"),
    full: photoCardFull("c21", "J. M. W. Turner", "c. 1840", "assets/cards/c21.jpg")
  },
  {
    id: "c22",
    author: "Cy Twombly",
    year: "2007",
    title: "Cy Twombly, 2007",
    image: "assets/cards/c22.jpg",
    svg: photoCard("c22", "Cy Twombly", "2007", "assets/cards/c22.jpg"),
    browseSvg: photoCardBrowse("c22", "Cy Twombly", "2007", "assets/cards/c22.jpg"),
    full: photoCardFull("c22", "Cy Twombly", "2007", "assets/cards/c22.jpg")
  },
  {
    id: "c23",
    author: "Frank Wilbert Stokes",
    year: "",
    title: "Frank Wilbert Stokes",
    image: "assets/cards/c23.jpg",
    svg: photoCard("c23", "Frank Wilbert Stokes", "", "assets/cards/c23.jpg"),
    browseSvg: photoCardBrowse("c23", "Frank Wilbert Stokes", "", "assets/cards/c23.jpg"),
    full: photoCardFull("c23", "Frank Wilbert Stokes", "", "assets/cards/c23.jpg")
  },
  {
    id: "c24",
    author: "Frederic Edwin Church",
    year: "",
    title: "Frederic Edwin Church",
    image: "assets/cards/c24.jpg",
    svg: photoCard("c24", "Frederic Edwin Church", "", "assets/cards/c24.jpg"),
    browseSvg: photoCardBrowse("c24", "Frederic Edwin Church", "", "assets/cards/c24.jpg"),
    full: photoCardFull("c24", "Frederic Edwin Church", "", "assets/cards/c24.jpg")
  },
  {
    id: "c25",
    author: "Frederic Edwin Church",
    year: "1857",
    title: "Frederic Edwin Church, 1857",
    image: "assets/cards/c25.jpg",
    svg: photoCard("c25", "Frederic Edwin Church", "1857", "assets/cards/c25.jpg"),
    browseSvg: photoCardBrowse("c25", "Frederic Edwin Church", "1857", "assets/cards/c25.jpg"),
    full: photoCardFull("c25", "Frederic Edwin Church", "1857", "assets/cards/c25.jpg")
  },
  {
    id: "c26",
    author: "Joan Miró",
    year: "1961",
    title: "Joan Miró, 1961",
    image: "assets/cards/c26.jpg",
    svg: photoCard("c26", "Joan Miró", "1961", "assets/cards/c26.jpg"),
    browseSvg: photoCardBrowse("c26", "Joan Miró", "1961", "assets/cards/c26.jpg"),
    full: photoCardFull("c26", "Joan Miró", "1961", "assets/cards/c26.jpg")
  },
  {
    id: "c27",
    author: "Claude Monet",
    year: "1906",
    title: "Claude Monet, 1906",
    image: "assets/cards/c27.jpg",
    svg: photoCard("c27", "Claude Monet", "1906", "assets/cards/c27.jpg"),
    browseSvg: photoCardBrowse("c27", "Claude Monet", "1906", "assets/cards/c27.jpg"),
    full: photoCardFull("c27", "Claude Monet", "1906", "assets/cards/c27.jpg")
  },
  {
    id: "c28",
    author: "James McNeill Whistler",
    year: "1872",
    title: "James McNeill Whistler, 1872",
    image: "assets/cards/c28.jpg",
    svg: photoCard("c28", "James McNeill Whistler", "1872", "assets/cards/c28.jpg"),
    browseSvg: photoCardBrowse("c28", "James McNeill Whistler", "1872", "assets/cards/c28.jpg"),
    full: photoCardFull("c28", "James McNeill Whistler", "1872", "assets/cards/c28.jpg")
  },
  {
    id: "c29",
    author: "Katsushika Hokusai",
    year: "c. 1830–33",
    title: "Katsushika Hokusai, c. 1830–33",
    image: "assets/cards/c29.jpg",
    svg: photoCard("c29", "Katsushika Hokusai", "c. 1830–33", "assets/cards/c29.jpg"),
    browseSvg: photoCardBrowse("c29", "Katsushika Hokusai", "c. 1830–33", "assets/cards/c29.jpg"),
    full: photoCardFull("c29", "Katsushika Hokusai", "c. 1830–33", "assets/cards/c29.jpg")
  },
  {
    id: "c30",
    author: "Odilon Redon",
    year: "c. 1903",
    title: "Odilon Redon, c. 1903",
    image: "assets/cards/c30.jpg",
    svg: photoCard("c30", "Odilon Redon", "c. 1903", "assets/cards/c30.jpg"),
    browseSvg: photoCardBrowse("c30", "Odilon Redon", "c. 1903", "assets/cards/c30.jpg"),
    full: photoCardFull("c30", "Odilon Redon", "c. 1903", "assets/cards/c30.jpg")
  },
  {
    id: "c31",
    author: "Piet Mondrian",
    year: "1942–43",
    title: "Piet Mondrian, 1942–43",
    image: "assets/cards/c31.jpg",
    svg: photoCard("c31", "Piet Mondrian", "1942–43", "assets/cards/c31.jpg"),
    browseSvg: photoCardBrowse("c31", "Piet Mondrian", "1942–43", "assets/cards/c31.jpg"),
    full: photoCardFull("c31", "Cy Twombly", "1968", "assets/cards/c31.jpg")
  },
  {
    id: "c32",
    author: "Winslow Homer",
    year: "1899",
    title: "Winslow Homer, 1899",
    image: "assets/cards/c32.jpg",
    svg: photoCard("c32", "Winslow Homer", "1899", "assets/cards/c32.jpg"),
    browseSvg: photoCardBrowse("c32", "Winslow Homer", "1899", "assets/cards/c32.jpg"),
    full: photoCardFull("c32", "Winslow Homer", "1899", "assets/cards/c32.jpg")
  },
  {
    id: "c33",
    author: "Paul Signac",
    year: "1898",
    title: "Paul Signac, 1898",
    image: "assets/cards/c33.jpg",
    svg: photoCard("c33", "Paul Signac", "1898", "assets/cards/c33.jpg"),
    browseSvg: photoCardBrowse("c33", "Paul Signac", "1898", "assets/cards/c33.jpg"),
    full: photoCardFull("c33", "Paul Signac", "1898", "assets/cards/c33.jpg")
  },
  {
    id: "c34",
    author: "Cy Twombly",
    year: "1985",
    title: "Cy Twombly, 1985",
    image: "assets/cards/c34.jpg",
    svg: photoCard("c34", "Cy Twombly", "1985", "assets/cards/c34.jpg"),
    browseSvg: photoCardBrowse("c34", "Cy Twombly", "1985", "assets/cards/c34.jpg"),
    full: photoCardFull("c34", "Cy Twombly", "1985", "assets/cards/c34.jpg")
  },
  {
    id: "c35",
    author: "Hermann Hendrich",
    year: "",
    title: "Hermann Hendrich",
    image: "assets/cards/c35.jpg",
    svg: photoCard("c35", "Hermann Hendrich", "", "assets/cards/c35.jpg"),
    browseSvg: photoCardBrowse("c35", "Hermann Hendrich", "", "assets/cards/c35.jpg"),
    full: photoCardFull("c35", "Hermann Hendrich", "", "assets/cards/c35.jpg")
  },
  {
    id: "c36",
    author: "Harald Sohlberg",
    year: "1914",
    title: "Harald Sohlberg, 1914",
    image: "assets/cards/c36.jpg",
    svg: photoCard("c36", "Harald Sohlberg", "1914", "assets/cards/c36.jpg"),
    browseSvg: photoCardBrowse("c36", "Harald Sohlberg", "1914", "assets/cards/c36.jpg"),
    full: photoCardFull("c36", "Harald Sohlberg", "1914", "assets/cards/c36.jpg")
  },
  {
    id: "c37",
    author: "Wassily Kandinsky",
    year: "",
    title: "Wassily Kandinsky",
    image: "assets/cards/c37.jpg",
    svg: photoCard("c37", "Wassily Kandinsky", "", "assets/cards/c37.jpg"),
    browseSvg: photoCardBrowse("c37", "Wassily Kandinsky", "", "assets/cards/c37.jpg"),
    full: photoCardFull("c37", "Wassily Kandinsky", "", "assets/cards/c37.jpg")
  },
  {
    id: "c38",
    author: "John William Beatty",
    year: "1928",
    title: "John William Beatty, 1928",
    image: "assets/cards/c38.jpg",
    svg: photoCard("c38", "John William Beatty", "1928", "assets/cards/c38.jpg"),
    browseSvg: photoCardBrowse("c38", "John William Beatty", "1928", "assets/cards/c38.jpg"),
    full: photoCardFull("c38", "John William Beatty", "1928", "assets/cards/c38.jpg")
  },
  {
    id: "c39",
    author: "Karl Nordström",
    year: "",
    title: "Karl Nordström",
    image: "assets/cards/c39.jpg",
    svg: photoCard("c39", "Karl Nordström", "", "assets/cards/c39.jpg"),
    browseSvg: photoCardBrowse("c39", "Karl Nordström", "", "assets/cards/c39.jpg"),
    full: photoCardFull("c39", "Karl Nordström", "", "assets/cards/c39.jpg")
  },
  {
    id: "c40",
    author: "Cy Twombly",
    year: "2001",
    title: "Cy Twombly, 2001",
    image: "assets/cards/c40.jpg",
    svg: photoCard("c40", "Cy Twombly", "2001", "assets/cards/c40.jpg"),
    browseSvg: photoCardBrowse("c40", "Cy Twombly", "2001", "assets/cards/c40.jpg"),
    full: photoCardFull("c40", "Cy Twombly", "2001", "assets/cards/c40.jpg")
  },
  {
    id: "c41",
    author: "Édouard Manet",
    year: "1882",
    title: "Édouard Manet, 1882",
    image: "assets/cards/c41.jpg",
    svg: photoCard("c41", "Édouard Manet", "1882", "assets/cards/c41.jpg"),
    browseSvg: photoCardBrowse("c41", "Édouard Manet", "1882", "assets/cards/c41.jpg"),
    full: photoCardFull("c41", "Édouard Manet", "1882", "assets/cards/c41.jpg")
  },
  {
    id: "c42",
    author: "J. M. W. Turner",
    year: "1842",
    title: "J. M. W. Turner, 1842",
    image: "assets/cards/c42.jpg",
    svg: photoCard("c42", "J. M. W. Turner", "1842", "assets/cards/c42.jpg"),
    browseSvg: photoCardBrowse("c42", "J. M. W. Turner", "1842", "assets/cards/c42.jpg"),
    full: photoCardFull("c42", "J. M. W. Turner", "1842", "assets/cards/c42.jpg")
  },
  {
    id: "c43",
    author: "Henri Matisse",
    year: "1910",
    title: "Henri Matisse, 1910",
    image: "assets/cards/c43.jpg",
    svg: photoCard("c43", "Henri Matisse", "1910", "assets/cards/c43.jpg"),
    browseSvg: photoCardBrowse("c43", "Henri Matisse", "1910", "assets/cards/c43.jpg"),
    full: photoCardFull("c43", "Henri Matisse", "1910", "assets/cards/c43.jpg")
  },
  {
    id: "c44",
    author: "Wassily Kandinsky",
    year: "1913",
    title: "Wassily Kandinsky, 1913",
    image: "assets/cards/c44.jpg",
    svg: photoCard("c44", "Wassily Kandinsky", "1913", "assets/cards/c44.jpg"),
    browseSvg: photoCardBrowse("c44", "Wassily Kandinsky", "1913", "assets/cards/c44.jpg"),
    full: photoCardFull("c44", "Wassily Kandinsky", "1913", "assets/cards/c44.jpg")
  },
  {
    id: "c45",
    author: "Paul Klee",
    year: "1932",
    title: "Paul Klee, 1932",
    image: "assets/cards/c45.jpg",
    svg: photoCard("c45", "Paul Klee", "1932", "assets/cards/c45.jpg"),
    browseSvg: photoCardBrowse("c45", "Paul Klee", "1932", "assets/cards/c45.jpg"),
    full: photoCardFull("c45", "Paul Klee", "1932", "assets/cards/c45.jpg")
  },
  {
    id: "c46",
    author: "Piet Mondrian",
    year: "1930",
    title: "Piet Mondrian, 1930",
    image: "assets/cards/c46.jpg",
    svg: photoCard("c46", "Piet Mondrian", "1930", "assets/cards/c46.jpg"),
    browseSvg: photoCardBrowse("c46", "Piet Mondrian", "1930", "assets/cards/c46.jpg"),
    full: photoCardFull("c46", "Piet Mondrian", "1930", "assets/cards/c46.jpg")
  },
  {
    id: "c47",
    author: "Cy Twombly",
    year: "2011",
    title: "Cy Twombly, 2011",
    image: "assets/cards/c47.jpg",
    svg: photoCard("c47", "Cy Twombly", "2011", "assets/cards/c47.jpg"),
    browseSvg: photoCardBrowse("c47", "Cy Twombly", "2011", "assets/cards/c47.jpg"),
    full: photoCardFull("c47", "Cy Twombly", "2011", "assets/cards/c47.jpg")
  },
  {
    id: "c48",
    author: "Kazimir Malevich",
    year: "1915",
    title: "Kazimir Malevich, 1915",
    image: "assets/cards/c48.jpg",
    svg: photoCard("c48", "Kazimir Malevich", "1915", "assets/cards/c48.jpg"),
    browseSvg: photoCardBrowse("c48", "Kazimir Malevich", "1915", "assets/cards/c48.jpg"),
    full: photoCardFull("c48", "Kazimir Malevich", "1915", "assets/cards/c48.jpg")
  },
  {
    id: "c49",
    author: "James McNeill Whistler",
    year: "1871",
    title: "James McNeill Whistler, 1871",
    image: "assets/cards/c49.jpg",
    svg: photoCard("c49", "James McNeill Whistler", "1871", "assets/cards/c49.jpg"),
    browseSvg: photoCardBrowse("c49", "James McNeill Whistler", "1871", "assets/cards/c49.jpg"),
    full: photoCardFull("c49", "James McNeill Whistler", "1871", "assets/cards/c49.jpg")
  },
  {
    id: "c50",
    author: "Odilon Redon",
    year: "1914",
    title: "Odilon Redon, 1914",
    image: "assets/cards/c50.jpg",
    svg: photoCard("c50", "Odilon Redon", "1914", "assets/cards/c50.jpg"),
    browseSvg: photoCardBrowse("c50", "Odilon Redon", "1914", "assets/cards/c50.jpg"),
    full: photoCardFull("c50", "Odilon Redon", "1914", "assets/cards/c50.jpg")
  },
  {
    id: "c51",
    author: "Paul Klee",
    year: "1922",
    title: "Paul Klee, 1922",
    image: "assets/cards/c51.jpg",
    svg: photoCard("c51", "Paul Klee", "1922", "assets/cards/c51.jpg"),
    browseSvg: photoCardBrowse("c51", "Paul Klee", "1922", "assets/cards/c51.jpg"),
    full: photoCardFull("c51", "Paul Klee", "1922", "assets/cards/c51.jpg")
  },
  {
    id: "c52",
    author: "Hilma af Klint",
    year: "1907",
    title: "Hilma af Klint, 1907",
    image: "assets/cards/c52.jpg",
    svg: photoCard("c52", "Hilma af Klint", "1907", "assets/cards/c52.jpg"),
    browseSvg: photoCardBrowse("c52", "Hilma af Klint", "1907", "assets/cards/c52.jpg"),
    full: photoCardFull("c52", "Hilma af Klint", "1907", "assets/cards/c52.jpg")
  }
];

const SONUIT_CREDITS = {
  "c06": { work: "Il suonatore di liuto", source: "Hermitage, San Pietroburgo · Pubblico dominio", file: "File:Caravaggio_-_The_Lute_Player.jpg" },
  "c01": { work: "Pioggia, vapore e velocità – La Grande Ferrovia Occidentale", source: "National Gallery, Londra · Pubblico dominio", file: "https://www.artchive.com/artwork/rain-steam-and-speed-joseph-mallord-william-turner-1844/", source: "National Gallery, Londra · Pubblico dominio (immagine: Artchive)" },
  "c10": { work: "Nove draghi (detail del rotolo Jiulongtu)", source: "Museum of Fine Arts, Boston · Pubblico dominio", file: "File:Nine Dragons, detail, Song Dynasty.jpg" },
  "c31": { work: "Broadway Boogie Woogie", source: "Museum of Modern Art, New York · Pubblico dominio", file: "File:Piet_Mondrian,_1942_-_Broadway_Boogie_Woogie.jpg" },
  // Cy Twombly works: source cytwombly.org (Cy Twombly Foundation). In copyright — educational use only.
  "c03": { work: "Untitled", source: "cytwombly.org · © Cy Twombly Foundation", file: "https://cytwombly.org/artworks/paintings/untitled-1970/" },
  "c22": { work: "Untitled (Blooming, A Scattering of Blossoms & Other Things)", source: "WikiArt · © Cy Twombly Foundation", file: "https://www.wikiart.org/en/cy-twombly/untitled-blooming-a-scattering-of-blossoms-other-things-1" },
  "c26": { work: "Bleu II (Blue II)", source: "Centre Pompidou, Parigi · WikiArt · © Successió Miró", file: "https://www.wikiart.org/en/joan-miro/blue-ii" },
  "c34": { work: "Wilder Shores of Love", source: "cytwombly.org · © Cy Twombly Foundation", file: "https://cytwombly.org/artworks/paintings/wilder-shores-of-love-1985/" },
  "c40": { work: "Lepanto", source: "cytwombly.org · © Cy Twombly Foundation", file: "https://cytwombly.org/artworks/paintings/lepanto-2001/" },
  "c47": { work: "Untitled (Camino Real)", source: "cytwombly.org · © Cy Twombly Foundation", file: "https://cytwombly.org/artworks/paintings/untitled-camino-real-2011/" },
  "c27": { work: "Water Lilies", source: "Art Institute of Chicago · CC0", file: "File:Claude_Monet_-_Water_Lilies_-_Google_Art_Project.jpg" },
  "c28": { work: "Nocturne: Blue and Gold—Southampton Water", source: "Art Institute of Chicago · Pubblico dominio", file: "File:James_McNeill_Whistler_-_Nocturne-_Blue_and_Gold--Southampton_Water_-_Google_Art_Project.jpg" },
  "c29": { work: "Under the Wave off Kanagawa (La grande onda)", source: "The Metropolitan Museum of Art · Pubblico dominio", file: "File:Tsunami_by_hokusai_19th_century.jpg" },
  "c30": { work: "Flower Clouds", source: "Art Institute of Chicago · Pubblico dominio", file: "File:Odilon_Redon_-_Flower_Clouds_-_Google_Art_Project.jpg" },

  "c32": { work: "After the Hurricane, Bahamas", source: "Art Institute of Chicago · Pubblico dominio", file: "File:Winslow_Homer_-_After_the_Hurricane,_Bahamas_-_Google_Art_Project.jpg" },
  "c33": { work: "Evening", source: "Art Institute of Chicago · Pubblico dominio", file: "File:Signac_-_1960.850_-_Evening.jpg" },


  "c41": { work: "Il bar delle Folies-Bergère", source: "Courtauld Gallery, Londra · Pubblico dominio", file: "File:Edouard_Manet,_A_Bar_at_the_Folies-Bergère.jpg" },
  "c42": { work: "Tempesta di neve: vapore presso l'imbocco di un porto", source: "Tate, Londra · Pubblico dominio", file: "File:Joseph_Mallord_William_Turner_-_Snow_Storm_-_Steam-Boat_off_a_Harbour's_Mouth_-_WGA23178.jpg" },
  "c43": { work: "La danza (II)", source: "Hermitage, San Pietroburgo · Pubblico dominio", file: "File:Henri_Matisse_-_Dance_II_(Hermitage_Museum).jpg" },
  "c44": { work: "Improvisation No. 30 (Cannons)", source: "Art Institute of Chicago · Pubblico dominio", file: "File:Vasily_Kandinsky_-_Improvisation_No._30_(Cannons)_-_1931.511_-_Art_Institute_of_Chicago.jpg" },
  "c45": { work: "Ad Parnassum", source: "Kunstmuseum Bern · Pubblico dominio", file: "File:Ad_Parnassum,_Paul_Klee_(1932,_274).jpg" },
  "c46": { work: "Composizione con rosso, blu e giallo", source: "Pubblico dominio · Wikimedia Commons", file: "File:Piet_Mondriaan,_1930_-_Mondrian_Composition_II_in_Red,_Blue,_and_Yellow.jpg" },

  "c48": { work: "Quadrato nero", source: "Galleria Tret'jakov, Mosca · Opera 1915 di pubblico dominio (foto: Wikimedia Commons, CC BY-SA 4.0)", file: "File:Black_Square_(Malevich,_1915,_GTG)_by_shakko_01.jpg" },
  "c49": { work: "Composizione in grigio e nero n. 1", source: "Musée d'Orsay, Parigi · Pubblico dominio", file: "File:Whistlers_Mother_high_res.jpg" },
  "c50": { work: "Il ciclope", source: "Kröller-Müller Museum · Pubblico dominio", file: "File:1914_Redon_Zyklop_anagoria.JPG" },
  "c51": { work: "La macchina che cinguetta (Die Zwitscher-Maschine)", source: "MoMA, New York · Pubblico dominio", file: "File:Die_Zwitscher-Maschine_(Twittering_Machine),_1922_-_Paul_Klee.jpg" },
  "c52": { work: "The Ten Largest, n. 3 (Giovinezza)", source: "Stiftelsen Hilma af Klints Verk · Pubblico dominio", file: "File:Hilma_af_Klint_—_The_Ten_Largest_—_Number_3_Youth.jpg" }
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

function photoCardFull(id, author, year, img){
  const dims = CARD_IMG_DIMS[id] || [720, 534];
  const ratio = dims[0] / dims[1];
  const MAXW = 138, MAXH = 78;
  let artW = MAXH * ratio, artH = MAXH;
  if (artW > MAXW) { artW = MAXW; artH = MAXW / ratio; }
  artW = Math.round(artW * 100) / 100;
  artH = Math.round(artH * 100) / 100;
  const a = id.replace(/[^a-z0-9]/gi,'') + 'f';
  const credit = author ? (author + (year ? ', ' + year : '')) : '';
  const W = artW + 12;
  const artBottom = 6 + artH;
  const textY = artBottom + 9.5;
  const H = artBottom + 21;
  const cx = W / 2;
  const font = credit ? Math.min(4.6, artW / (credit.length * 0.62)) : 4.6;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" role="img" aria-label="Carta Sonuit${credit ? ': ' + escapeXml(credit) : ''}">
  <defs>
    <clipPath id="${a}art"><rect x="6" y="6" width="${artW}" height="${artH}" rx="2"/></clipPath>
    <linearGradient id="${a}shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1a1712" stop-opacity=".08"/>
      <stop offset="100%" stop-color="#1a1712" stop-opacity=".18"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="5" fill="#f3ecdf"/>
  <rect x="3.5" y="3.5" width="${W - 7}" height="${H - 7}" rx="4" fill="none" stroke="#b8924a" stroke-width=".8"/>
  <g clip-path="url(#${a}art)">
    <rect x="6" y="6" width="${artW}" height="${artH}" fill="#243447"/>
    <image href="${escapeXml(img)}" xlink:href="${escapeXml(img)}" x="6" y="6" width="${artW}" height="${artH}" preserveAspectRatio="xMidYMid meet"/>
    <rect x="6" y="6" width="${artW}" height="${artH}" fill="url(#${a}shade)"/>
  </g>
  <rect x="6" y="6" width="${artW}" height="${artH}" rx="2" fill="none" stroke="#c9a86a" stroke-width=".7"/>
  <text x="${cx}" y="${textY}" font-family="Georgia,serif" font-size="${font.toFixed(2)}" fill="#3a332a" text-anchor="middle" letter-spacing=".3">${escapeXml(credit)}</text>
  <circle cx="${cx}" cy="${H - 7}" r=".7" fill="#b8924a"/>
  <line x1="${cx - 27}" y1="${H - 7}" x2="${cx - 7}" y2="${H - 7}" stroke="#b8924a" stroke-width=".35"/>
  <line x1="${cx + 7}" y1="${H - 7}" x2="${cx + 27}" y2="${H - 7}" stroke="#b8924a" stroke-width=".35"/>
</svg>`;
}

function escapeXml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function getCardById(id){ return SONUIT_CARDS.find(c=>c.id===id); }
function getDeck(){ return SONUIT_CARDS.map(c=>({...c})); }
