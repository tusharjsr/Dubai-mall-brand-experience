// The Dubai Mall — property data for the interactive sales deck

export const property = {
  name: "The Dubai Mall",
  tagline: "The World's Most Visited Destination",
  subTagline: "An immersive platform for retail, culture, and live experience — at planetary scale.",
  location: "Downtown Dubai, United Arab Emirates",
  opened: "2008",
  owner: "Emaar Properties",
  gfa: "12.1M", // Gross Floor Area in sq ft
  gla: "3.77M", // Gross Leasable Area
  stores: "1,300+",
  visitors: "105M", // 2024 footfall
  visitorYoY: "+19%",
  parking: "14,000",
  hotels: "2", // Address Downtown + Address Dubai Mall
  aquariumPanels: "32,880",
  burjKhalifaHeight: "828m",
};

export const sections = [
  { id: "opening", label: "Opening", kicker: "01" },
  { id: "why", label: "Why This Property", kicker: "02" },
  { id: "retail", label: "Retail", kicker: "03" },
  { id: "luxury", label: "Luxury", kicker: "04" },
  { id: "dining", label: "Dining & Lifestyle", kicker: "05" },
  { id: "attractions", label: "Attractions", kicker: "06" },
  { id: "events", label: "Events & Platform", kicker: "07" },
  { id: "venues", label: "Venues", kicker: "08" },
  { id: "contact", label: "Partner", kicker: "09" },
];

export const stats = [
  { value: "105M", label: "Annual Visitors", note: "FY 2024 — +19% YoY" },
  { value: "12.1M", label: "Sq Ft GFA", note: "Among the largest on Earth" },
  { value: "1,300+", label: "Retail & F&B Outlets", note: "Across 15 categories" },
  { value: "250+", label: "F&B Concepts", note: "From Michelin to street" },
];

export const demographics = [
  { label: "International Tourists", value: 62, accent: "From 200+ countries" },
  { label: "GCC Residents", value: 22, accent: "High net-worth" },
  { label: "UAE Residents", value: 16, accent: "Affluent locals" },
];

export const tenantCategories = [
  { name: "Luxury & Fashion", count: "240+", anchor: "Fashion Avenue" },
  { name: "Jewelry & Watches", count: "180+", anchor: "Gold Souk extension" },
  { name: "Beauty & Wellness", count: "95+", anchor: "Beauty Hall" },
  { name: "Lifestyle & Home", count: "220+", anchor: "Multiple zones" },
  { name: "F&B", count: "250+", anchor: "Flagship restaurants" },
  { name: "Entertainment", count: "40+", anchor: "Family & thrill" },
];

export const luxuryBrands = [
  "Chanel", "Dior", "Louis Vuitton", "Hermès", "Gucci", "Prada",
  "Cartier", "Saint Laurent", "Bottega Veneta", "Rolex", "Valentino",
  "Burberry", "Celine", "Loewe", "Fendi", "Dolce & Gabbana",
  "Van Cleef & Arpels", "Bulgari", "Tiffany & Co.", "Balenciaga"
];

export const attractions = [
  {
    name: "Dubai Aquarium & Underwater Zoo",
    stat: "10M litre tank · 32,880 panels",
    desc: "One of the world's largest suspended aquariums. A cathedral of living water at the heart of the mall.",
  },
  {
    name: "VR Park",
    stat: "7,000 sqm · 30+ experiences",
    desc: "The world's largest indoor virtual reality theme park. A destination inside a destination.",
  },
  {
    name: "Dubai Ice Rink",
    stat: "Olympic-sized · NHL spec",
    desc: "Year-round ice sports and public skating. A winter world in the Arabian desert.",
  },
  {
    name: "KidZania",
    stat: "7,000 sqm edutainment",
    desc: "Role-play city for children. Where families spend hours — and spend more everywhere else.",
  },
  {
    name: "Reel Cinemas",
    stat: "22 screens · PLATINUM suites",
    desc: "The UAE's flagship cinema experience with VIP platinum suites and gourmet dining.",
  },
  {
    name: "The Waterfall",
    stat: "24m · Human-diver sculptures",
    desc: "A landmark sculptural installation that anchors the mall's vertical axis.",
  },
];

export const events = [
  {
    name: "Dubai Shopping Festival",
    stat: "28 consecutive editions",
    desc: "The region's flagship retail mega-event — 6+ weeks of activations, performances, and record-breaking footfall.",
  },
  {
    name: "Global Superstar Concerts",
    stat: "Arena-grade productions",
    desc: "International headline tours, DJ residencies, and cultural performances staged in the mall's atrium and Souk terrace.",
  },
  {
    name: "Fashion Forward",
    stat: "Runway · Launch · Capsule",
    desc: "Exclusive runway shows, regional premieres, and capsule drop activations on Fashion Avenue's central runway.",
  },
  {
    name: "Brand Activations",
    stat: "Turn-key platforms",
    desc: "From automotive reveals to beauty pop-ups — 40,000+ sqm of activation-ready space with in-house production support.",
  },
];

export const venues = [
  {
    name: "Fashion Avenue Grand Atrium",
    capacity: "2,500 standing",
    type: "Runway · Launch · Gala",
    desc: "The most photographed runway in the region. Triple-height marble with bespoke lighting rigs.",
  },
  {
    name: "Souk Dome Terrace",
    capacity: "5,000 standing",
    type: "Concert · Festival",
    desc: "Open-air terrace overlooking Burj Khalifa and Dubai Fountain. The city's most cinematic stage.",
  },
  {
    name: "Exhibition Halls",
    capacity: "12,000 sqm configurable",
    type: "Convention · Expo · Trade",
    desc: "Column-free modular halls with direct mall circulation. Built for scale.",
  },
  {
    name: "Performing Arts Suite",
    capacity: "650 seated",
    type: "Theatre · Recital · Premiere",
    desc: "An intimate acoustic hall for cultural programming, premieres, and VIP presentations.",
  },
];

export const sponsorshipTiers = [
  {
    tier: "Headline",
    price: "From $2.5M",
    perks: ["Title integration on flagship events", "Dedicated venue takeover (7 days)", "Full digital + OOH across property", "12-month exclusive category lock"],
  },
  {
    tier: "Signature",
    price: "From $800K",
    perks: ["Branded activation zones", "Priority event bookings", "Cross-channel media inclusion", "6-month category protection"],
  },
  {
    tier: "Curated",
    price: "From $250K",
    perks: ["Seasonal activation windows", "Digital inclusion on property network", "Content licensing", "3-month category hold"],
  },
];

export const leasingPaths = [
  {
    path: "Luxury Flagship",
    audience: "Maison houses & haute couture",
    focus: "Fashion Avenue · 2,500–8,000 sq ft",
    pitch: "A double-height, triple-exposure address beside the world's most photographed runway.",
  },
  {
    path: "Contemporary Retail",
    audience: "Global fashion & lifestyle brands",
    focus: "Grand Atrium · 1,500–4,000 sq ft",
    pitch: "Prime high-traffic frontage in the mall's most-circulated artery.",
  },
  {
    path: "F&B Flagship",
    audience: "Celebrity chefs & emerging concepts",
    focus: "The Village · Waterfront · 3,000–12,000 sq ft",
    pitch: "Outdoor terraces with Burj Khalifa views. Nightlife-grade footfall after 10pm.",
  },
  {
    path: "Pop-Up & Capsule",
    audience: "Brand activations & drops",
    focus: "Turn-key units · 400–1,200 sq ft",
    pitch: "From 4 weeks to 6 months. Fully fitted, fully supported, fast to market.",
  },
];
