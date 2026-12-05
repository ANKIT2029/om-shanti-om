/* =====================  COMPANY DATA  ===================== */
const COMPANY = {
  brand: "Om Shanti Om",
  legal: "Om Shanti Om Pvt. Ltd.",
  contact: "Aryan Raj",
  contactNote: "S/O Chandrashekhar Prasad",
  address: "Domchanch, District Koderma, Jharkhand – 825418, India",
  shortAddress: "Domchanch, Koderma, Jharkhand – 825418",
  phone: "+91 7870860808",
  phoneRaw: "917870860808",
  email: "ankit95721raj@gmail.com",
  gstin: "[GSTIN_NUMBER_PLACEHOLDER]",
  fssai: "[FSSAI_LICENSE_PLACEHOLDER]",
};
const waLink = (text) => `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(text)}`;
const inr = (n) => "₹" + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

