/* =====================  PRODUCT DATA  ===================== */
const CATEGORIES = [
  { id: "masala", label: "MASALA PRODUCTS", tag: "MASALA PRODUCTS", sub: "Spices" },
  { id: "aata", label: "AATA & BESAN", tag: "AATA & BESAN", sub: "Flour Products" },
  { id: "oil", label: "EDIBLE OIL", tag: "EDIBLE OIL", sub: "Oils" },
];
const SIZE_SETS = {
  masala: [{ label: "100g", f: 0.1 }, { label: "200g", f: 0.2 }, { label: "500g", f: 0.5 }, { label: "1kg", f: 1 }, { label: "5kg", f: 5 }],
  aata: [{ label: "500g", f: 0.5 }, { label: "1kg", f: 1 }, { label: "5kg", f: 5 }, { label: "10kg", f: 10 }, { label: "25kg Bulk", f: 25 }],
  oil: [{ label: "500ml", f: 0.5 }, { label: "1 Litre", f: 1 }, { label: "2 Litre", f: 2 }, { label: "5 Litre Jar", f: 5 }, { label: "15 Litre Tin", f: 15 }],
};
const DISCOUNT = [1.08, 1.04, 1, 0.97, 0.93];
const round5 = (n) => Math.max(5, Math.round(n / 5) * 5);
const SHELF = { masala: "12 months", aata: "3 months", oil: "9 months" };

// [id, name, subtitle, category, price per kg/L, colour, description, popularity]
const RAW = [
  ["haldi", "Haldi Powder", "Turmeric Powder", "masala", 220, "#F2A900", "Vibrant, aromatic turmeric ground from sun-dried selected rhizomes. Rich colour for everyday cooking.", 98],
  ["mirchi", "Mirchi Powder", "Red Chilli Powder", "masala", 320, "#C62828", "Bright red, medium-hot chilli powder with bold colour and balanced heat.", 95],
  ["dhaniya", "Dhaniya Powder", "Coriander Powder", "masala", 180, "#6B8E23", "Freshly ground coriander with a warm, citrusy aroma that lifts curries and dals.", 90],
  ["garam", "Garam Masala", "Whole-spice Blend", "masala", 650, "#6D4C41", "A fragrant blend of premium whole spices, ground in small batches to lock in aroma.", 96],
  ["jeera", "Jeera Powder", "Cumin Powder", "masala", 420, "#8D6E3F", "Earthy, aromatic cumin powder from cleaned and roasted seeds.", 85],
  ["kitchenking", "Kitchen King Masala", "All-purpose Blend", "masala", 480, "#D84315", "A versatile all-purpose masala for paneer, vegetables and gravies.", 82],
  ["kalimirch", "Kali Mirch Powder", "Black Pepper Powder", "masala", 800, "#37474F", "Pungent, freshly ground black pepper with a sharp, lingering heat.", 74],
  ["chaat", "Chaat Masala", "Tangy Spice Mix", "masala", 420, "#EF6C00", "Tangy, savoury mix for chaat, salads and fruit.", 78],
  ["meat", "Meat / Chicken Masala", "Non-veg Curry Blend", "masala", 500, "#AD1457", "Robust spice blend for rich, restaurant-style meat and chicken curries.", 80],
  ["sabji", "Sabji Masala", "Vegetable Spice Mix", "masala", 400, "#E65100", "Everyday blend that gives dry and gravy vegetables a home-style flavour.", 79],
  ["wheat", "Wheat Aata", "Chakki Fresh Whole Wheat Flour", "aata", 38, "#C99A4B", "Stone-ground (chakki fresh) whole wheat flour for soft, fluffy rotis.", 97],
  ["multigrain", "Multigrain Aata", "Wheat, Oats & Millets", "aata", 48, "#8D6E63", "A nutritious blend of whole wheat and multiple grains for fibre-rich rotis.", 76],
  ["besan", "Chana Besan", "Fine Gram Flour", "aata", 95, "#E0B000", "Finely milled gram flour for pakoras, kadhi, ladoo and batters.", 93],
  ["maida", "Maida", "Refined Wheat Flour", "aata", 42, "#B0A090", "Soft, finely milled refined flour for bakery, naan, samosa and sweets.", 70],
  ["suji", "Suji", "Semolina / Rava", "aata", 46, "#D9B26F", "Clean, evenly graded semolina for upma, halwa, idli and sweets.", 72],
  ["sattu", "Sattu", "Roasted Chana Sattu", "aata", 85, "#A1887F", "Stone-ground roasted chana flour, a traditional high-protein staple of Jharkhand and Bihar.", 88],
  ["mustard", "Mustard Oil", "Kachi Ghani Pure Mustard Oil", "oil", 175, "#C9A100", "Cold-pressed kachi ghani mustard oil with a strong pungent aroma and natural flavour.", 99],
  ["soybean", "Soybean Oil", "Refined Soybean Oil", "oil", 130, "#7CB342", "Light, refined soybean oil suitable for everyday frying and cooking.", 75],
  ["sunflower", "Sunflower Oil", "Refined Sunflower Oil", "oil", 150, "#F9A825", "Light and neutral refined sunflower oil, rich in vitamin E.", 81],
  ["groundnut", "Groundnut Oil", "Filtered Groundnut Oil", "oil", 210, "#BF8F2E", "Filtered groundnut oil with a nutty aroma, ideal for deep frying and traditional dishes.", 73],
];
const PRODUCTS = RAW.map(([id, name, sub, cat, unit, color, desc, pop], i) => {
  const sizes = SIZE_SETS[cat].map((s, k) => ({
    label: s.label,
    price: round5(unit * s.f * DISCOUNT[k]),
    sku: `OSO-${id.slice(0, 4).toUpperCase()}-${s.label.replace(/[^0-9A-Za-z]/g, "").toUpperCase()}`,
  }));
  const prices = sizes.map((s) => s.price);
  return { id, name, sub, cat, color, desc, pop, order: i, sizes, min: Math.min(...prices), max: Math.max(...prices), shelfLife: SHELF[cat] };
});
const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).tag || "";
const FEATURED_IDS = ["haldi", "mustard", "besan", "garam"];
const MAX_PRICE = 3800;

