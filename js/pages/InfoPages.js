/* =====================  FORMS & INFO PAGES  ===================== */
const inputCls = "mt-1 w-full border border-[#D5D5D5] p-2.5 text-sm font-normal outline-none focus:border-brand";

function WholesaleForm() {
  const [f, setF] = useState({ name: "", business: "", type: "Retailer", phone: "", city: "", gstin: "", message: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.business.trim() || f.phone.replace(/\D/g, "").length < 10 || !f.city.trim())
      return setErr("Please fill name, business, a valid phone number and city / state.");
    setErr("");
    window.open(waLink(`*DEALER / WHOLESALE ENQUIRY* – ${COMPANY.legal}\n\nName: ${f.name}\nBusiness: ${f.business}\nType: ${f.type}\nPhone: ${f.phone}\nCity / State: ${f.city}\nGSTIN: ${f.gstin || "-"}\nMessage: ${f.message || "-"}`), "_blank");
    setSent(true);
  };
  return (
    <form onSubmit={submit} className="border border-[#E5E5E5] p-6 space-y-4 bg-white">
      <h3 className="font-bold uppercase tracking-wide">Dealer / Distributor Enquiry</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="text-xs font-bold">Your Name *<input className={inputCls} value={f.name} onChange={set("name")} /></label>
        <label className="text-xs font-bold">Business Name *<input className={inputCls} value={f.business} onChange={set("business")} /></label>
        <label className="text-xs font-bold">I am a<select className={inputCls} value={f.type} onChange={set("type")}><option>Retailer</option><option>Wholesaler</option><option>Distributor</option><option>Institution / Hotel</option></select></label>
        <label className="text-xs font-bold">Phone / WhatsApp *<input type="tel" className={inputCls} value={f.phone} onChange={set("phone")} /></label>
        <label className="text-xs font-bold">City / State *<input className={inputCls} value={f.city} onChange={set("city")} /></label>
        <label className="text-xs font-bold">GSTIN (optional)<input className={inputCls} value={f.gstin} onChange={set("gstin")} /></label>
      </div>
      <label className="text-xs font-bold block">Requirements<textarea rows={4} className={inputCls} value={f.message} onChange={set("message")} placeholder="Products, monthly quantity, area of operation…" /></label>
      {err && <div className="text-sm text-red-600">{err}</div>}
      {sent && <div className="text-sm text-green-700">WhatsApp opened with your enquiry — press Send to confirm. Thank you!</div>}
      <button className="bg-brand hover:bg-red-700 text-white font-bold text-xs tracking-wider px-8 py-3">SEND ENQUIRY</button>
    </form>
  );
}

function ContactSection() {
  const [f, setF] = useState({ name: "", phone: "", email: "", message: "" });
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.message.trim() || f.phone.replace(/\D/g, "").length < 10) return setErr("Please enter name, a valid phone number and your message.");
    setErr("");
    window.open(waLink(`*CONTACT MESSAGE* – ${COMPANY.legal}\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email || "-"}\n\n${f.message}`), "_blank");
    setSent(true);
  };
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-2 gap-10">
      <div>
        <div className="border border-[#E5E5E5] p-6 space-y-4">
          <h3 className="font-bold uppercase tracking-wide border-b-2 border-brand pb-2 inline-block">Get In Touch</h3>
          <p className="flex gap-3 text-sm"><I n="user" s={18} className="text-brand shrink-0" /><span><b>{COMPANY.contact}</b><br /><span className="text-gray-500">{COMPANY.contactNote}</span></span></p>
          <p className="flex gap-3 text-sm"><I n="pin" s={18} className="text-brand shrink-0" /><span>{COMPANY.legal}<br />{COMPANY.address}</span></p>
          <p className="flex gap-3 text-sm"><I n="phone" s={18} className="text-brand shrink-0" /><span><a href="tel:+917870860808" className="hover:text-brand">7870860808</a> (Call / WhatsApp)</span></p>
          <p className="flex gap-3 text-sm"><I n="mail" s={18} className="text-brand shrink-0" /><a href={`mailto:${COMPANY.email}`} className="hover:text-brand break-all">{COMPANY.email}</a></p>
        </div>
        <iframe title="Domchanch, Koderma map" className="w-full h-72 mt-6 border border-[#E5E5E5]" loading="lazy" src="https://maps.google.com/maps?q=Domchanch%2C%20Koderma%2C%20Jharkhand%20825418&z=13&output=embed" />
      </div>
      <form onSubmit={submit} className="border border-[#E5E5E5] p-6 space-y-4 self-start">
        <h3 className="font-bold uppercase tracking-wide border-b-2 border-brand pb-2 inline-block">Send Us A Message</h3>
        <label className="text-xs font-bold block">Name *<input className={inputCls} value={f.name} onChange={set("name")} /></label>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="text-xs font-bold block">Phone *<input type="tel" className={inputCls} value={f.phone} onChange={set("phone")} /></label>
          <label className="text-xs font-bold block">Email<input type="email" className={inputCls} value={f.email} onChange={set("email")} /></label>
        </div>
        <label className="text-xs font-bold block">Message *<textarea rows={5} className={inputCls} value={f.message} onChange={set("message")} /></label>
        {err && <div className="text-sm text-red-600">{err}</div>}
        {sent && <div className="text-sm text-green-700">WhatsApp opened — press Send to deliver your message.</div>}
        <button className="bg-brand hover:bg-red-700 text-white font-bold text-xs tracking-wider px-8 py-3">SEND MESSAGE</button>
      </form>
    </section>
  );
}

const Wrap = ({ children }) => <div className="max-w-5xl mx-auto px-4 py-12">{children}</div>;

function About({ go }) {
  return (
    <>
      <PageBanner title="About Us" go={go} />
      <Wrap>
        <h2 className="text-2xl font-bold">{COMPANY.legal}</h2>
        <div className="w-14 h-1 bg-brand my-4" />
        <p className="text-gray-600 leading-relaxed">Om Shanti Om Pvt. Ltd. is a manufacturing, wholesale and retail business of FMCG food products based in Domchanch, District Koderma, Jharkhand (825418). We prepare and pack pure spices, chakki-fresh aata, besan and edible oils for households, local retailers and wholesalers.</p>
        <p className="text-gray-600 leading-relaxed mt-4">Led by <b>{COMPANY.contact}</b>, our promise is simple: honest weight, honest price and consistent quality in every pack — from 100g masala pouches to 25kg flour bags and 15 litre oil tins.</p>
        <div className="grid sm:grid-cols-3 gap-6 mt-10">
          {[["Our Mission", "Bring pure, affordable everyday staples to every kitchen in Jharkhand and beyond."], ["Our Promise", "Careful sourcing, hygienic processing and sealed, tamper-evident packaging."], ["Our Reach", "Retail packs, wholesale lots and dealer supply across Jharkhand and neighbouring states."]].map(([t, d]) => (
            <div key={t} className="border border-[#E5E5E5] p-6 border-t-4 border-t-brand"><h3 className="font-bold uppercase text-sm tracking-wide">{t}</h3><p className="text-sm text-gray-600 mt-2">{d}</p></div>
          ))}
        </div>
      </Wrap>
    </>
  );
}
function Network({ go }) {
  return (
    <>
      <PageBanner title="Our Network" go={go} />
      <Wrap>
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold">Wholesale & Dealership</h2>
            <div className="w-14 h-1 bg-brand my-4" />
            <p className="text-gray-600">We invite retailers, wholesalers and distributors across Jharkhand and neighbouring states to partner with Om Shanti Om.</p>
            <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc pl-5">
              <li>Competitive dealer margins on all categories</li>
              <li>Bulk packs: 5kg, 10kg, 25kg flour and 5L / 15L oil</li>
              <li>Consistent supply direct from the manufacturer</li>
              <li>GST invoicing for registered businesses</li>
            </ul>
            <p className="mt-6 text-sm">Prefer a call? <a className="text-brand font-bold" href="tel:+917870860808">{COMPANY.phone}</a></p>
          </div>
          <WholesaleForm />
        </div>
      </Wrap>
    </>
  );
}
function Quality({ go }) {
  const items = [
    ["shield", "FSSAI Compliance", `Operating under FSSAI regulations. License No.: ${COMPANY.fssai}`],
    ["flask", "Batch Quality Checks", "Raw materials and finished goods inspected for purity, moisture and adulteration."],
    ["factory", "Hygienic Manufacturing", "Clean processing, food-grade packaging and tamper-evident sealing."],
    ["file", "Transparent Labelling", `Net weight, MRP, batch and shelf-life on every pack. GSTIN: ${COMPANY.gstin}`],
  ];
  return (
    <>
      <PageBanner title="Quality & Compliance" go={go} />
      <Wrap>
        <div className="grid sm:grid-cols-2 gap-6">
          {items.map(([ic, t, d]) => (
            <div key={t} className="border border-[#E5E5E5] p-6 flex gap-4"><I n={ic} s={32} className="text-brand shrink-0" /><div><h3 className="font-bold uppercase text-sm tracking-wide">{t}</h3><p className="text-sm text-gray-600 mt-1">{d}</p></div></div>
          ))}
        </div>
      </Wrap>
    </>
  );
}
function Contact({ go }) { return (<><PageBanner title="Contact Us" go={go} /><ContactSection /></>); }
function Legal({ go, kind }) {
  const terms = kind === "terms";
  return (
    <>
      <PageBanner title={terms ? "Terms & Conditions" : "Privacy Policy"} go={go} />
      <Wrap>
        <div className="text-sm text-gray-600 space-y-4 leading-relaxed">
          {terms ? (
            <>
              <p>All prices shown are MRP for the listed pack sizes and may change without notice. Orders and enquiries are confirmed only after verification by {COMPANY.legal} over phone or WhatsApp.</p>
              <p>Delivery timelines, freight and wholesale rates are quoted separately. Goods once dispatched can be returned only for damaged or incorrect supply, reported within 48 hours of delivery.</p>
              <p>Disputes are subject to the jurisdiction of courts in Koderma, Jharkhand. (Placeholder text — have this reviewed by a legal advisor before launch.)</p>
            </>
          ) : (
            <>
              <p>We collect only the details you enter in our forms (name, phone, address, GSTIN, message) to process your order or enquiry.</p>
              <p>This website has no server database: submitted details are sent to us through WhatsApp at your own initiative. We do not sell your information to third parties.</p>
              <p>To request deletion of your data, email {COMPANY.email}. (Placeholder text — have this reviewed before launch.)</p>
            </>
          )}
        </div>
      </Wrap>
    </>
  );
}

