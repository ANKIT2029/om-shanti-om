/* =====================  FOOTER & WHATSAPP BUTTON  ===================== */
function Footer({ go, goCategory }) {
  const L = ({ onClick, children }) => <li><button onClick={onClick} className="text-gray-300 hover:text-brand text-sm text-left">{children}</button></li>;
  const H = ({ children }) => <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-4 pb-2 border-b border-gray-600">{children}</h4>;
  return (
    <footer className="bg-charcoal mt-8">
      <div className="max-w-7xl mx-auto px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Logo light size={38} />
          <div className="mt-4 text-sm text-gray-300 space-y-1.5">
            <p className="font-semibold text-white">{COMPANY.legal}</p>
            <p>{COMPANY.shortAddress}</p>
            <p>Phone: <a href="tel:+917870860808" className="hover:text-brand">7870860808</a></p>
            <p>Email: <a href={`mailto:${COMPANY.email}`} className="hover:text-brand break-all">{COMPANY.email}</a></p>
            <p>GSTIN: {COMPANY.gstin}</p>
            <p>FSSAI License No.: {COMPANY.fssai}</p>
          </div>
        </div>
        <div>
          <H>Product Categories</H>
          <ul className="space-y-2.5">
            <L onClick={() => goCategory("masala")}>Masala Products</L>
            <L onClick={() => goCategory("aata")}>Aata & Besan</L>
            <L onClick={() => goCategory("oil")}>Edible Oil</L>
            <L onClick={() => go("network")}>Bulk Wholesale Packs</L>
          </ul>
        </div>
        <div>
          <H>Useful Links</H>
          <ul className="space-y-2.5">
            <L onClick={() => go("about")}>About The Company</L>
            <L onClick={() => go("network")}>Our Network</L>
            <L onClick={() => go("quality")}>Quality Standards</L>
            <L onClick={() => go("contact")}>Contact Us</L>
            <L onClick={() => go("terms")}>Terms & Conditions</L>
            <L onClick={() => go("privacy")}>Privacy Policy</L>
          </ul>
        </div>
        <div>
          <H>Connect & WhatsApp</H>
          <a href={waLink("Hello Om Shanti Om, I would like to know more about your products.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white font-bold text-xs tracking-wider px-5 py-3">
            <I n="msg" s={18} /> CHAT: {COMPANY.phone}
          </a>
          <div className="flex gap-3 mt-5">
            {["f", "in", "yt"].map((t) => (
              <a key={t} href="#/home" onClick={(e) => e.preventDefault()} aria-label="Social link" className="w-9 h-9 border border-gray-500 text-gray-300 hover:bg-brand hover:border-brand hover:text-white flex items-center justify-center text-xs font-bold uppercase">{t}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 text-center text-xs text-gray-400 py-4">© 2026 Om Shanti Om Pvt. Ltd. All Rights Reserved.</div>
    </footer>
  );
}
function WhatsAppFab() {
  return (
    <a href={waLink("Hello Om Shanti Om, I would like to know more about your products.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-30 bg-[#25D366] hover:bg-[#1ebe5b] text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg transition"><I n="msg" s={28} /></a>
  );
}

