/**
 * Central photography registry.
 * All photos are from Unsplash (https://unsplash.com/license) and were
 * checked for availability and relevance. Reference images by key so
 * swapping a photo only ever happens here.
 */

const u = (id) => `https://images.unsplash.com/photo-${id}`;

export const images = {
  // ── Studio / working ────────────────────────────────────────
  sketchWireframe: { src: u("1581291518857-4e27b48ff24e"), alt: "Hand sketching a website wireframe on paper with a pen" },
  wireframeWall: { src: u("1531403009284-440f080d1e12"), alt: "Hand arranging printed interface wireframes on a wall" },
  stickyPlanning: { src: u("1512758017271-d7b84c2113f1"), alt: "Planning board covered with handwritten sticky notes" },
  deskPlanning: { src: u("1432888498266-38ffec3eaf0a"), alt: "Overhead view of a desk with wireframe sketches, a phone and markers" },
  checklist: { src: u("1484480974693-6ca0a78fb36b"), alt: "Person writing a checklist in a notebook" },
  brightDesk: { src: u("1499951360447-b19be8fe80f5"), alt: "Bright, minimal desk with a laptop and an external monitor" },
  windowWorkspace: { src: u("1497215728101-856f4ea42174"), alt: "Sunlit workspace with a laptop beside tall windows and plants" },
  uiOnMonitor: { src: u("1559028012-481c04fa702d"), alt: "Desktop monitor showing website interface designs" },
  webDesignScreens: { src: u("1547658719-da2b51169166"), alt: "Website design open on a desktop screen next to a tablet and phone" },
  tabletSketch: { src: u("1586717791821-3f44a563fa4c"), alt: "Designer sketching an app layout on a tablet with a stylus" },
  swatches: { src: u("1561070791-2526d30994b5"), alt: "Colour swatches and printed design studies on a table" },
  handsTyping: { src: u("1486312338219-ce68d2c6f44d"), alt: "Hands typing on a laptop keyboard" },
  writingNotes: { src: u("1434030216411-0b793f4b4173"), alt: "Person writing notes by hand beside a coffee cup" },
  analyticsLaptop: { src: u("1460925895917-afdab827c52f"), alt: "Laptop showing an analytics dashboard with charts" },
  analyticsDark: { src: u("1551288049-bebda4e38f71"), alt: "Screen displaying business analytics charts and graphs" },
  chartsLaptop: { src: u("1504868584819-f8e8b4b6d7e3"), alt: "Laptop on a sofa showing a report with bar and donut charts" },
  documentsReview: { src: u("1454165804606-c3d57bc86b40"), alt: "Two people reviewing documents next to a laptop" },
  meetingLaptop: { src: u("1517245386807-bb43f82c33c4"), alt: "People discussing a project around a laptop" },
  developerDesk: { src: u("1551434678-e076c223a692"), alt: "Developers working at desks with large monitors" },
  calendarCoffee: { src: u("1506784983877-45594efa4cbe"), alt: "Paper calendar with goals written on it beside a cup of coffee" },
  plannerOpen: { src: u("1435527173128-983b87201f4d"), alt: "Open weekly planner on a table" },
  cardPayment: { src: u("1563013544-824ae1b704d3"), alt: "Person paying online with a credit card on a laptop" },
  shoppingBags: { src: u("1607082348824-0a96f2a4b9da"), alt: "Shopping bags arranged on a dark surface" },
  whiteArchitecture: { src: u("1496307653780-42ee777d4833"), alt: "Minimal white building rising into a pale sky" },

  // ── Real estate ─────────────────────────────────────────────
  villaPool: { src: u("1600596542815-ffad4c1539a9"), alt: "Modern white villa with a swimming pool" },
  modernHouseDusk: { src: u("1600585154340-be6161a56a0c"), alt: "Contemporary house lit up at dusk" },
  whiteHousePalms: { src: u("1512917774080-9991f1c4c750"), alt: "White modern home with a pool and palm trees" },
  houseWithPool: { src: u("1564013799919-ab600027ffc6"), alt: "Two-storey house with a pool and garden" },
  livingRoom: { src: u("1600607687939-ce8a6c25118c"), alt: "Bright living room with white sofa and wooden wall panels" },
  loungeInterior: { src: u("1618221195710-dd6b41faaea6"), alt: "Warm, open-plan lounge interior" },

  // ── Healthcare ──────────────────────────────────────────────
  clinicRoom: { src: u("1629909613654-28e377c37b09"), alt: "Clean, bright dental clinic treatment room" },
  doctorPhone: { src: u("1576091160399-112ba8d25d1d"), alt: "Doctor in a white coat checking appointments on a phone" },
  hospitalReception: { src: u("1519494026892-80bbd2d6fd0d"), alt: "Modern hospital reception desk" },

  // ── Hospitality ─────────────────────────────────────────────
  resortDusk: { src: u("1551882547-ff40c63fe5fa"), alt: "Resort pool lined with palm trees at dusk" },
  hotelRoom: { src: u("1631049307264-da0ec9d70304"), alt: "Neatly made hotel bedroom with soft lighting" },
  poolDeck: { src: u("1566073771259-6a8506099945"), alt: "Hotel pool deck with sun loungers beside a timber lodge" },
  suiteBed: { src: u("1582719478250-c89cae4dc85b"), alt: "Hotel suite with a large bed and warm light" },

  // ── Education ───────────────────────────────────────────────
  studyDesk: { src: u("1501504905252-473c47e087f8"), alt: "Laptop, notebook and coffee on a study desk" },
  studentsLaptops: { src: u("1522202176988-66273c2fd55f"), alt: "Students working together on laptops" },
  onlineLesson: { src: u("1516321318423-f06f85e504b3"), alt: "Person pointing at a lesson on a laptop screen" },

  // ── Construction / architecture ─────────────────────────────
  constructionTeam: { src: u("1541888946425-d81bb19240f5"), alt: "Construction team standing on a large building site" },
  constructionSite: { src: u("1504307651254-35680f356dfd"), alt: "Workers in hard hats on a construction site" },
  blueprints: { src: u("1503387762-592deb58ef4e"), alt: "Architect reviewing building blueprints" },
  glassTowers: { src: u("1486406146926-c627a92ad1ab"), alt: "Glass office towers seen from below" },
  whiteFacade: { src: u("1487958449943-2429e8be8625"), alt: "Angular white building facade against the sky" },

  // ── Retail / e-commerce ─────────────────────────────────────
  boutique: { src: u("1441986300917-64674bd600d8"), alt: "Clothing boutique with shelves and hanging garments" },
  watchProduct: { src: u("1523275335684-37898b6baf30"), alt: "Two smartwatches photographed on a light background" },
  headphonesProduct: { src: u("1505740420928-5e560c06d30e"), alt: "Black headphones on a yellow background" },
  sneakerProduct: { src: u("1542291026-7eec264c27ff"), alt: "Red running shoe on a red background" },
  posCounter: { src: u("1556742049-0cfed4f6a45d"), alt: "Shop owner taking a contactless payment at the counter" },

  // ── Events ──────────────────────────────────────────────────
  concertCrowd: { src: u("1492684223066-81342ee5ff30"), alt: "Crowd at a concert with confetti in the air" },
  conferenceAudience: { src: u("1540575467063-178a50c2df87"), alt: "Audience seated at a conference talk" },
  conferenceStage: { src: u("1505373877841-8d25f7d46678"), alt: "Presentation on a large screen in a conference hall" },
  eventHall: { src: u("1511578314322-379afb476865"), alt: "Event hall set up with round tables before guests arrive" },

  // ── Business / professional ─────────────────────────────────
  handshake: { src: u("1521791136064-7986c2920216"), alt: "Two people shaking hands across a table" },
  consultantPortrait: { src: u("1573497019940-1c28c88b4f3e"), alt: "Smiling professional in a bright office" },
  boardroom: { src: u("1542744173-8e7e53415bb0"), alt: "Team meeting around a boardroom table with laptops" },

  // ── Startups / small business ───────────────────────────────
  startupLoft: { src: u("1559136555-9303baea8ebd"), alt: "Startup team working in a bright loft office" },
  shopFront: { src: u("1528698827591-e19ccd7bc23d"), alt: "Small independent shop front with a bicycle outside" },
  cafeOwners: { src: u("1556740758-90de374c12ad"), alt: "Small business owners working together in a cafe" },
};

/** Build a sized Unsplash URL (used for OG images and backgrounds). */
export function imageUrl(key, { w = 1600, h, q = 75 } = {}) {
  const img = images[key];
  if (!img) return "";
  const params = new URLSearchParams({ auto: "format", fit: "crop", w: String(w), q: String(q) });
  if (h) params.set("h", String(h));
  return `${img.src}?${params.toString()}`;
}
