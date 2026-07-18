// Travel content. Replace with Django API calls once backend is deployed.
export type Package = {
  slug: string;
  name: string;
  code: string;
  destination: string;
  country: string;
  duration: string;
  price: number;
  offerPrice: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  highlights: string[];
  overview: string;
  category: "Beach" | "Mountain" | "City" | "Adventure" | "Honeymoon" | "Cultural";
  included: string[];
  excluded: string[];
  itinerary: { day: number; title: string; detail: string }[];
};

export type Country = {
  slug: string;
  name: string;
  capital: string;
  currency: string;
  language: string;
  bestTime: string;
  image: string;
  overview: string;
};

export type Visa = {
  slug: string;
  country: string;
  code: string;
  flag: string;
  type: string;
  processing: string;
  fee: number;
  validity: string;
  image: string;
};

export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
};

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const packages: Package[] = [
  {
    slug: "maldives-overwater-escape",
    name: "Maldives Overwater Escape",
    code: "MLV-7N",
    destination: "Malé & Baa Atoll",
    country: "Maldives",
    duration: "7 Nights / 8 Days",
    price: 2890,
    offerPrice: 2199,
    rating: 4.9,
    reviews: 412,
    image: img("photo-1514282401047-d79a71a590e8"),
    gallery: [
      img("photo-1514282401047-d79a71a590e8"),
      img("photo-1573843981267-be1999ff37cd"),
      img("photo-1540202404-1b927e27fa8b"),
      img("photo-1586500036706-41963de24d8b"),
    ],
    highlights: ["Overwater villa", "Private sandbank picnic", "Sunset dolphin cruise", "Reef snorkelling"],
    overview:
      "Slip into a private overwater villa, dive into a kaleidoscope reef, and end your evenings on candlelit sandbanks. This curated 8-day journey blends quiet luxury with the bluest water on earth.",
    category: "Beach",
    included: ["4* Resort stay", "All meals", "Seaplane transfers", "Snorkel gear", "Sunset cruise"],
    excluded: ["International flights", "Visa fees", "Personal expenses", "Spa treatments"],
    itinerary: [
      { day: 1, title: "Arrival in Malé", detail: "Seaplane transfer to the resort, welcome dinner under the stars." },
      { day: 2, title: "Reef Day", detail: "Guided snorkel of the house reef, lazy lagoon afternoon." },
      { day: 3, title: "Sandbank Picnic", detail: "Private sandbank breakfast, dolphin cruise at sunset." },
      { day: 4, title: "Spa & Stillness", detail: "Optional overwater spa, dhoni sail." },
      { day: 5, title: "Baa Atoll", detail: "Day trip to a UNESCO biosphere reef." },
      { day: 6, title: "Local Island", detail: "Cultural visit to a Maldivian fishing village." },
      { day: 7, title: "Slow day", detail: "Beach yoga, farewell beach BBQ." },
      { day: 8, title: "Departure", detail: "Seaplane back to Malé and onward flight." },
    ],
  },
  {
    slug: "swiss-alps-grand-tour",
    name: "Swiss Alps Grand Tour",
    code: "CHE-9N",
    destination: "Zürich · Lucerne · Interlaken · Zermatt",
    country: "Switzerland",
    duration: "9 Nights / 10 Days",
    price: 3490,
    offerPrice: 2899,
    rating: 4.8,
    reviews: 287,
    image: img("photo-1530122037265-a5f1f91d3b99"),
    gallery: [
      img("photo-1530122037265-a5f1f91d3b99"),
      img("photo-1527668752968-14dc70a27c95"),
      img("photo-1531366936337-7c912a4589a7"),
      img("photo-1502810190503-8303352d0dd1"),
    ],
    highlights: ["Glacier Express", "Jungfraujoch — Top of Europe", "Matterhorn views", "Lake Lucerne cruise"],
    overview:
      "Glide through emerald lakes and crystalline glaciers aboard Switzerland's most scenic trains. A grand-tour itinerary built around the country's most cinematic viewpoints.",
    category: "Mountain",
    included: ["4* Hotels", "Swiss Travel Pass", "Daily breakfast", "Glacier Express ticket", "Cable car passes"],
    excluded: ["Lunch & dinner", "International flights", "Travel insurance"],
    itinerary: [
      { day: 1, title: "Zürich", detail: "Arrival, old-town stroll." },
      { day: 2, title: "Lucerne", detail: "Lake cruise and Chapel Bridge." },
      { day: 3, title: "Mt. Titlis", detail: "Rotair to the summit." },
      { day: 4, title: "Interlaken", detail: "Scenic train via Brünig Pass." },
      { day: 5, title: "Jungfraujoch", detail: "Top of Europe day trip." },
      { day: 6, title: "Bern", detail: "UNESCO old town." },
      { day: 7, title: "Glacier Express", detail: "Panoramic train to Zermatt." },
      { day: 8, title: "Matterhorn", detail: "Gornergrat sunrise." },
      { day: 9, title: "Geneva", detail: "Lake-side farewell." },
      { day: 10, title: "Departure", detail: "Transfer to airport." },
    ],
  },
  {
    slug: "santorini-honeymoon",
    name: "Santorini Honeymoon",
    code: "GRC-5N",
    destination: "Oia · Fira · Imerovigli",
    country: "Greece",
    duration: "5 Nights / 6 Days",
    price: 2190,
    offerPrice: 1799,
    rating: 4.9,
    reviews: 521,
    image: img("photo-1613395877344-13d4a8e0d49e"),
    gallery: [
      img("photo-1613395877344-13d4a8e0d49e"),
      img("photo-1570213489059-0aac6626cade"),
      img("photo-1601581875309-fafbf2d3ed3a"),
    ],
    highlights: ["Caldera-view suite", "Private catamaran sunset", "Wine tasting", "Couples spa"],
    overview:
      "Whitewashed villages, indigo domes, and a sunset that has launched a thousand love stories. A six-day Aegean honeymoon designed for two.",
    category: "Honeymoon",
    included: ["Caldera-view suite", "Daily breakfast", "Private transfers", "Catamaran cruise", "Couples spa"],
    excluded: ["Flights", "Lunch & dinner", "Tips"],
    itinerary: [
      { day: 1, title: "Arrival in Santorini", detail: "Private transfer, welcome wine." },
      { day: 2, title: "Oia", detail: "Sunset and rooftop dinner." },
      { day: 3, title: "Catamaran", detail: "Hot springs and red beach." },
      { day: 4, title: "Wine Country", detail: "Assyrtiko tasting." },
      { day: 5, title: "Imerovigli", detail: "Spa and caldera dinner." },
      { day: 6, title: "Departure", detail: "Transfer to airport." },
    ],
  },
  {
    slug: "kyoto-cherry-blossom",
    name: "Kyoto Cherry Blossom",
    code: "JPN-6N",
    destination: "Kyoto · Nara · Osaka",
    country: "Japan",
    duration: "6 Nights / 7 Days",
    price: 2790,
    offerPrice: 2299,
    rating: 4.8,
    reviews: 198,
    image: img("photo-1493976040374-85c8e12f0c0e"),
    gallery: [
      img("photo-1493976040374-85c8e12f0c0e"),
      img("photo-1528360983277-13d401cdc186"),
      img("photo-1545569341-9eb8b30979d9"),
    ],
    highlights: ["Sakura riverside walk", "Tea ceremony", "Bamboo grove", "Bullet train day-trip"],
    overview:
      "Time it right and watch Kyoto bloom pink. Temples, teahouses, and a slow, deliberate journey through Japan's spiritual heart.",
    category: "Cultural",
    included: ["Boutique ryokan", "Daily breakfast", "JR pass 7-day", "Tea ceremony", "English guide"],
    excluded: ["Flights", "Some meals", "Geisha experience"],
    itinerary: [
      { day: 1, title: "Arrival", detail: "Welcome at Kyoto station." },
      { day: 2, title: "Gion", detail: "Kiyomizu temple and Hanami-koji." },
      { day: 3, title: "Arashiyama", detail: "Bamboo grove and tea." },
      { day: 4, title: "Nara", detail: "Friendly deer and Todai-ji." },
      { day: 5, title: "Osaka", detail: "Bullet-train food crawl." },
      { day: 6, title: "Fushimi Inari", detail: "10,000 torii at dawn." },
      { day: 7, title: "Departure", detail: "Transfer to airport." },
    ],
  },
  {
    slug: "bali-island-escape",
    name: "Bali Island Escape",
    code: "IDN-6N",
    destination: "Ubud · Seminyak · Nusa Penida",
    country: "Indonesia",
    duration: "6 Nights / 7 Days",
    price: 1690,
    offerPrice: 1199,
    rating: 4.7,
    reviews: 631,
    image: img("photo-1537996194471-e657df975ab4"),
    gallery: [
      img("photo-1537996194471-e657df975ab4"),
      img("photo-1518548419970-58e3b4079ab2"),
      img("photo-1573790387438-4da905039392"),
    ],
    highlights: ["Rice terraces", "Beach club day", "Nusa Penida cliffs", "Sunset surf"],
    overview:
      "Lush jungle by morning, surf-soaked sunsets by evening. A balanced Bali week that pairs Ubud calm with Seminyak's beach-club energy.",
    category: "Beach",
    included: ["Villa stays", "Daily breakfast", "Private driver", "Boat to Nusa Penida"],
    excluded: ["Flights", "Visa", "Spa treatments"],
    itinerary: [
      { day: 1, title: "Arrival", detail: "Welcome in Seminyak." },
      { day: 2, title: "Beach Day", detail: "Potato Head sunset." },
      { day: 3, title: "Ubud", detail: "Rice terraces and temple." },
      { day: 4, title: "Nusa Penida", detail: "Kelingking cliff day-trip." },
      { day: 5, title: "Surf & Spa", detail: "Beach and massage." },
      { day: 6, title: "Free Day", detail: "Optional Mt. Batur sunrise." },
      { day: 7, title: "Departure", detail: "Transfer to airport." },
    ],
  },
  {
    slug: "iceland-northern-lights",
    name: "Iceland Northern Lights",
    code: "ISL-5N",
    destination: "Reykjavík · Golden Circle · South Coast",
    country: "Iceland",
    duration: "5 Nights / 6 Days",
    price: 2990,
    offerPrice: 2499,
    rating: 4.9,
    reviews: 174,
    image: img("photo-1531366936337-7c912a4589a7"),
    gallery: [
      img("photo-1531366936337-7c912a4589a7"),
      img("photo-1483347756197-71ef80e95f73"),
      img("photo-1504541989296-eed1f3873c64"),
    ],
    highlights: ["Aurora chase", "Blue Lagoon", "Glacier hike", "Black-sand beach"],
    overview:
      "Hunt the aurora across volcanic plains, soak in geothermal pools, and walk on a glacier — Iceland in six unforgettable days.",
    category: "Adventure",
    included: ["Boutique hotels", "Daily breakfast", "Aurora tour", "Blue Lagoon entry", "Glacier hike"],
    excluded: ["Flights", "Lunch & dinner", "4x4 rental"],
    itinerary: [
      { day: 1, title: "Reykjavík", detail: "City stroll and harbour dinner." },
      { day: 2, title: "Golden Circle", detail: "Geysir, Gullfoss, Thingvellir." },
      { day: 3, title: "South Coast", detail: "Seljalandsfoss and Reynisfjara." },
      { day: 4, title: "Glacier Hike", detail: "Sólheimajökull crampon walk." },
      { day: 5, title: "Aurora Night", detail: "Guided dark-sky chase." },
      { day: 6, title: "Departure", detail: "Blue Lagoon then airport." },
    ],
  },
];

export const countries: Country[] = [
  { slug: "maldives", name: "Maldives", capital: "Malé", currency: "MVR", language: "Dhivehi", bestTime: "Nov – Apr", image: img("photo-1514282401047-d79a71a590e8"), overview: "1,200 coral islands scattered across the Indian Ocean." },
  { slug: "switzerland", name: "Switzerland", capital: "Bern", currency: "CHF", language: "German · French · Italian", bestTime: "Jun – Sep", image: img("photo-1530122037265-a5f1f91d3b99"), overview: "Alpine peaks, panoramic trains, and timeless lakeside towns." },
  { slug: "greece", name: "Greece", capital: "Athens", currency: "EUR", language: "Greek", bestTime: "May – Oct", image: img("photo-1613395877344-13d4a8e0d49e"), overview: "Whitewashed islands and the cradle of Western civilization." },
  { slug: "japan", name: "Japan", capital: "Tokyo", currency: "JPY", language: "Japanese", bestTime: "Mar – May & Oct – Nov", image: img("photo-1493976040374-85c8e12f0c0e"), overview: "Where ancient ritual meets neon-lit futurism." },
  { slug: "indonesia", name: "Indonesia", capital: "Jakarta", currency: "IDR", language: "Bahasa Indonesia", bestTime: "Apr – Oct", image: img("photo-1537996194471-e657df975ab4"), overview: "17,000+ islands of beach, jungle and culture." },
  { slug: "iceland", name: "Iceland", capital: "Reykjavík", currency: "ISK", language: "Icelandic", bestTime: "Sep – Mar (aurora)", image: img("photo-1504541989296-eed1f3873c64"), overview: "Fire, ice, and the world's most surreal landscapes." },
  { slug: "uae", name: "United Arab Emirates", capital: "Abu Dhabi", currency: "AED", language: "Arabic", bestTime: "Nov – Mar", image: img("photo-1512453979798-5ea266f8880c"), overview: "Futuristic skylines beside golden dunes." },
  { slug: "thailand", name: "Thailand", capital: "Bangkok", currency: "THB", language: "Thai", bestTime: "Nov – Feb", image: img("photo-1528181304800-259b08848526"), overview: "Temples, turquoise islands, and street-food legends." },
];

export const visas: Visa[] = [
  { slug: "uae-tourist", country: "United Arab Emirates", code: "AE", flag: "🇦🇪", type: "Tourist e-Visa", processing: "3–5 days", fee: 120, validity: "30 days", image: img("photo-1512453979798-5ea266f8880c") },
  { slug: "schengen", country: "Schengen (EU)", code: "EU", flag: "🇪🇺", type: "Short-stay Schengen", processing: "10–15 days", fee: 95, validity: "90 days", image: img("photo-1499856871958-5b9627545d1a") },
  { slug: "uk-visitor", country: "United Kingdom", code: "GB", flag: "🇬🇧", type: "Standard Visitor", processing: "15 days", fee: 145, validity: "6 months", image: img("photo-1513635269975-59663e0ac1ad") },
  { slug: "usa-b1b2", country: "United States", code: "US", flag: "🇺🇸", type: "B1/B2 Tourist", processing: "4–8 weeks", fee: 185, validity: "10 years", image: img("photo-1485871981521-5b1fd3805eee") },
  { slug: "canada-evisa", country: "Canada", code: "CA", flag: "🇨🇦", type: "Visitor Visa", processing: "3–4 weeks", fee: 165, validity: "10 years", image: img("photo-1503614472-8c93d56e92ce") },
  { slug: "australia-etas", country: "Australia", code: "AU", flag: "🇦🇺", type: "Visitor (subclass 600)", processing: "2–3 weeks", fee: 195, validity: "12 months", image: img("photo-1523482580672-f109ba8cb9be") },
  { slug: "japan-evisa", country: "Japan", code: "JP", flag: "🇯🇵", type: "Tourist e-Visa", processing: "5–7 days", fee: 60, validity: "90 days", image: img("photo-1493976040374-85c8e12f0c0e") },
  { slug: "singapore-evisa", country: "Singapore", code: "SG", flag: "🇸🇬", type: "Tourist e-Visa", processing: "3–5 days", fee: 45, validity: "30 days", image: img("photo-1525625293386-3f8f99389edd") },
];

export const blogs: Blog[] = [
  { slug: "maldives-on-a-budget", title: "Maldives on a Budget: Yes, It's Possible", excerpt: "Local islands, guesthouse stays, and how to keep the same blue water for half the price.", image: img("photo-1573843981267-be1999ff37cd"), category: "Budget Travel", author: "Aanya R.", date: "Mar 12, 2026", readTime: "6 min" },
  { slug: "schengen-visa-2026", title: "Schengen Visa in 2026: The Complete Walkthrough", excerpt: "Documents, appointments, and the small details that get applications approved fast.", image: img("photo-1499856871958-5b9627545d1a"), category: "Visa Guides", author: "Visa Desk", date: "Feb 28, 2026", readTime: "9 min" },
  { slug: "best-time-japan", title: "When to Visit Japan: A Month-by-Month Guide", excerpt: "From sakura to autumn maple, here's what each season actually looks like.", image: img("photo-1493976040374-85c8e12f0c0e"), category: "Destination", author: "Kenji T.", date: "Feb 14, 2026", readTime: "7 min" },
  { slug: "honeymoon-greece", title: "10 Honeymoon Ideas for the Greek Islands", excerpt: "Beyond Santorini — quieter Cycladic islands designed for two.", image: img("photo-1613395877344-13d4a8e0d49e"), category: "Honeymoon", author: "Sofia P.", date: "Jan 30, 2026", readTime: "5 min" },
];

export const stats = [
  { value: "120K+", label: "Happy Travellers" },
  { value: "180+", label: "Destinations" },
  { value: "60+", label: "Visa Countries" },
  { value: "4.9★", label: "Avg. Rating" },
];

export const reviews = [
  { trip: "Maldives Honeymoon", text: "Absolutely flawless. From the seaplane welcome to the surprise sandbank dinner — every detail was thought through." },
  { trip: "Swiss Alps Grand Tour", text: "Best train trip of my life. The Glacier Express in first class is worth every cent." },
  { trip: "Schengen Visa", text: "Got approved in 8 days with zero stress. Documentation team is gold." },
];

export type Deal = {
  slug: string;
  title: string;
  category: "Package" | "Visa" | "Hotel" | "Activity";
  image: string;
  discount: string;
  price: number;
  offerPrice: number;
  validTill: string;
  summary: string;
  highlights: string[];
  terms: string[];
};

export const deals: Deal[] = [
  { slug: "maldives-monsoon-flash", title: "Maldives Monsoon Flash Sale", category: "Package", image: img("photo-1514282401047-d79a71a590e8"), discount: "40% OFF", price: 2890, offerPrice: 1699, validTill: "Aug 31, 2026", summary: "Overwater villa + seaplane + all meals — our biggest Maldives drop of the year.", highlights: ["Overwater villa", "All meals", "Seaplane transfers", "Sunset cruise"], terms: ["Min 4 nights", "Non-refundable", "Blackout dates apply"] },
  { slug: "schengen-fast-track", title: "Schengen Visa Fast-Track", category: "Visa", image: img("photo-1499856871958-5b9627545d1a"), discount: "25% OFF", price: 95, offerPrice: 71, validTill: "Sep 30, 2026", summary: "Priority appointment + document prep + tracking. Approved in under 10 days.", highlights: ["Priority slot", "Document prep", "Real-time tracking", "Refund on rejection"], terms: ["Excludes embassy fees", "Subject to slot availability"] },
  { slug: "atlantis-dubai-stay", title: "Atlantis The Palm — 3N Stay", category: "Hotel", image: img("photo-1582719508461-905c673771fd"), discount: "30% OFF", price: 1490, offerPrice: 1042, validTill: "Dec 15, 2026", summary: "Ocean-view room, Aquaventure passes, dolphin bay access — Dubai's icon at a steal.", highlights: ["Ocean-view room", "Aquaventure entry", "Buffet breakfast", "Free WiFi"], terms: ["Twin sharing", "Non-refundable"] },
  { slug: "desert-safari-combo", title: "Dubai Desert Safari + BBQ", category: "Activity", image: img("photo-1518684079-3c830dcef090"), discount: "50% OFF", price: 120, offerPrice: 59, validTill: "Rolling", summary: "Dune bashing, camel ride, henna, and live shows with BBQ dinner under the stars.", highlights: ["Pickup + drop", "Live tanoura & belly dance", "Unlimited BBQ", "Camel & quad"], terms: ["Daily 3 PM start", "Not for pregnant guests"] },
  { slug: "kyoto-early-bird", title: "Kyoto Cherry Blossom — Early Bird", category: "Package", image: img("photo-1493976040374-85c8e12f0c0e"), discount: "20% OFF", price: 2790, offerPrice: 2232, validTill: "Dec 31, 2026", summary: "Book by December for peak sakura departures — ryokan + JR pass included.", highlights: ["Boutique ryokan", "JR 7-day pass", "Tea ceremony", "English guide"], terms: ["Peak season blackout", "50% advance"] },
  { slug: "burj-khalifa-124", title: "Burj Khalifa At The Top", category: "Activity", image: img("photo-1512453979798-5ea266f8880c"), discount: "35% OFF", price: 65, offerPrice: 42, validTill: "Rolling", summary: "Skip-the-line entry to floors 124 & 125 of the world's tallest building.", highlights: ["Fast-track entry", "Floors 124 & 125", "Souvenir photo", "Digital ticket"], terms: ["Non-peak hours", "Instant confirmation"] },
];

export type Hotel = {
  slug: string;
  name: string;
  city: string;
  country: string;
  stars: 3 | 4 | 5;
  image: string;
  gallery: string[];
  pricePerNight: number;
  summary: string;
  amenities: string[];
  address: string;
};

export const hotels: Hotel[] = [
  { slug: "atlantis-the-palm-dubai", name: "Atlantis The Palm", city: "Dubai", country: "UAE", stars: 5, image: img("photo-1582719508461-905c673771fd"), gallery: [img("photo-1582719508461-905c673771fd"), img("photo-1571003123894-1f0594d2b5d9"), img("photo-1566073771259-6a8506099945")], pricePerNight: 420, summary: "Iconic ocean-front resort on the Palm — Aquaventure, dolphin bay, 20+ restaurants.", amenities: ["Private beach", "Aquaventure park", "Kids club", "Spa", "24/7 concierge"], address: "Crescent Road, The Palm, Dubai" },
  { slug: "burj-al-arab-jumeirah", name: "Burj Al Arab Jumeirah", city: "Dubai", country: "UAE", stars: 5, image: img("photo-1512453979798-5ea266f8880c"), gallery: [img("photo-1512453979798-5ea266f8880c"), img("photo-1571896349842-33c89424de2d")], pricePerNight: 1490, summary: "Sail-shaped icon of Dubai — duplex suites, gold accents, private butler service.", amenities: ["Butler service", "Helipad", "Underwater restaurant", "Rolls-Royce transfers"], address: "Jumeirah St, Dubai" },
  { slug: "conrad-maldives", name: "Conrad Maldives Rangali Island", city: "Rangali", country: "Maldives", stars: 5, image: img("photo-1573843981267-be1999ff37cd"), gallery: [img("photo-1573843981267-be1999ff37cd"), img("photo-1540202404-1b927e27fa8b")], pricePerNight: 890, summary: "Two-island resort with the world's first undersea residence and 12 restaurants.", amenities: ["Overwater villas", "Undersea restaurant", "Spa retreat", "Snorkel reef"], address: "Rangali Island, South Ari Atoll" },
  { slug: "the-ritz-carlton-tokyo", name: "The Ritz-Carlton Tokyo", city: "Tokyo", country: "Japan", stars: 5, image: img("photo-1528360983277-13d401cdc186"), gallery: [img("photo-1528360983277-13d401cdc186"), img("photo-1493976040374-85c8e12f0c0e")], pricePerNight: 720, summary: "Sky-high luxury above Roppongi — sweeping Mt. Fuji views on clear days.", amenities: ["Michelin dining", "Club lounge", "Spa", "Fitness centre"], address: "9-7-1 Akasaka, Minato-ku" },
  { slug: "santorini-canaves-oia", name: "Canaves Oia Suites", city: "Oia", country: "Greece", stars: 5, image: img("photo-1570213489059-0aac6626cade"), gallery: [img("photo-1570213489059-0aac6626cade"), img("photo-1601581875309-fafbf2d3ed3a")], pricePerNight: 640, summary: "Cave-cut suites with private plunge pools facing Santorini's legendary caldera.", amenities: ["Plunge pool", "Caldera view", "Wine cellar", "Yacht cruises"], address: "Main St, Oia, Santorini" },
  { slug: "swiss-alps-tschuggen", name: "Tschuggen Grand Hotel", city: "Arosa", country: "Switzerland", stars: 5, image: img("photo-1502810190503-8303352d0dd1"), gallery: [img("photo-1502810190503-8303352d0dd1"), img("photo-1530122037265-a5f1f91d3b99")], pricePerNight: 580, summary: "Alpine sanctuary with award-winning spa and direct ski-lift access.", amenities: ["Ski-in / ski-out", "Bergoase spa", "Michelin dining", "Kids club"], address: "Sonnenbergstrasse, Arosa" },
];

export type Activity = {
  slug: string;
  name: string;
  city: string;
  duration: string;
  price: number;
  offerPrice: number;
  image: string;
  gallery: string[];
  summary: string;
  highlights: string[];
  included: string[];
  meeting: string;
};

export const uaeActivities: Activity[] = [
  { slug: "desert-safari-dubai", name: "Desert Safari with BBQ Dinner", city: "Dubai", duration: "6 Hours", price: 120, offerPrice: 59, image: img("photo-1518684079-3c830dcef090"), gallery: [img("photo-1518684079-3c830dcef090"), img("photo-1544413164-5f1b361f5bea")], summary: "Dune bashing at sunset, camel ride, sandboarding, henna and live shows with a lavish BBQ buffet.", highlights: ["4x4 dune bashing", "Camel & quad ride", "Live tanoura + belly dance", "Unlimited BBQ"], included: ["Hotel pickup & drop", "Bottled water", "All shows"], meeting: "Pickup from your hotel across Dubai" },
  { slug: "burj-khalifa-at-the-top", name: "Burj Khalifa — At The Top", city: "Dubai", duration: "1.5 Hours", price: 65, offerPrice: 42, image: img("photo-1512453979798-5ea266f8880c"), gallery: [img("photo-1512453979798-5ea266f8880c"), img("photo-1546412414-e1885259563a")], summary: "Skip-the-line access to the observation decks on floors 124 and 125 of the world's tallest building.", highlights: ["Fast-track entry", "Floors 124 & 125", "Interactive telescopes", "Souvenir photo"], included: ["Digital ticket", "Guided orientation"], meeting: "Ground floor, Dubai Mall entrance" },
  { slug: "dubai-marina-yacht-cruise", name: "Dubai Marina Yacht Cruise", city: "Dubai", duration: "2 Hours", price: 85, offerPrice: 55, image: img("photo-1571003123894-1f0594d2b5d9"), gallery: [img("photo-1571003123894-1f0594d2b5d9"), img("photo-1544551763-46a013bb70d5")], summary: "Cruise past Dubai's iconic skyline with the Palm Jumeirah, Atlantis and Ain Dubai on the horizon.", highlights: ["Luxury yacht", "Sunset timings", "Snacks & drinks", "Live commentary"], included: ["Refreshments", "Life jackets"], meeting: "Dubai Marina Yacht Club" },
  { slug: "abu-dhabi-city-tour", name: "Abu Dhabi Full-Day City Tour", city: "Abu Dhabi", duration: "10 Hours", price: 140, offerPrice: 89, image: img("photo-1546412414-e1885259563a"), gallery: [img("photo-1546412414-e1885259563a"), img("photo-1512453979798-5ea266f8880c")], summary: "Sheikh Zayed Grand Mosque, Emirates Palace, Corniche and Ferrari World façade — Abu Dhabi in a day.", highlights: ["Sheikh Zayed Mosque", "Emirates Palace stop", "Heritage village", "Louvre Abu Dhabi (optional)"], included: ["Hotel pickup", "English guide", "AC vehicle"], meeting: "Pickup from Dubai hotels" },
  { slug: "atlantis-aquaventure", name: "Atlantis Aquaventure Waterpark", city: "Dubai", duration: "Full Day", price: 95, offerPrice: 62, image: img("photo-1582719508461-905c673771fd"), gallery: [img("photo-1582719508461-905c673771fd"), img("photo-1518684079-3c830dcef090")], summary: "The Middle East's largest waterpark — record-breaking slides, a private beach and shark encounters.", highlights: ["Leap of Faith slide", "Private beach", "Lost Chambers Aquarium (add-on)", "All rides included"], included: ["Full-day access", "Towels", "Locker"], meeting: "Atlantis The Palm entrance" },
  { slug: "hot-air-balloon-ras-al-khaimah", name: "Hot Air Balloon over Ras Al Khaimah", city: "Ras Al Khaimah", duration: "4 Hours", price: 260, offerPrice: 189, image: img("photo-1504609773096-104ff2c73ba4"), gallery: [img("photo-1504609773096-104ff2c73ba4"), img("photo-1518684079-3c830dcef090")], summary: "Sunrise flight over the Hajar Mountains and endless desert — an unforgettable UAE experience.", highlights: ["Sunrise flight", "60-min flight time", "Falcon show on landing", "Certificate"], included: ["Hotel pickup", "Gourmet breakfast", "Flight insurance"], meeting: "Pickup from Dubai / RAK hotels" },
];
