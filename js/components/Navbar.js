/* =====================  NAVBAR  ===================== */
const LINKS = [["home", "HOME"], ["about", "ABOUT US"], ["shop", "SHOP"], ["network", "OUR NETWORK"], ["quality", "QUALITY & COMPLIANCE"], ["contact", "CONTACT US"]];

function Navbar({ page, go, cartCount, openCart, query, setQuery, openProduct, goCategory }) {
  const [mobile, setMobile] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [shopMenu, setShopMenu] = useState(false);
  const q = query.trim().toLowerCase();
  const results = q ? PRODUCTS.filter((p) => (p.name + " " + p.sub).toLowerCase().includes(q)).slice(0, 6) : [];
  const nav = (id) => { go(id); setMobile(false); };
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
        <button onClick={() => nav("home")} aria-label="Home"><Logo /></button>
        <nav className="hidden lg:flex items-center gap-7">
          {LINKS.map(([id, label]) =>
            id === "shop" ? (
              <div key={id} className="relative" onMouseEnter={() => setShopMenu(true)} onMouseLeave={() => setShopMenu(false)}>
                <button onClick={() => nav("shop")} className={`text-[13px] font-bold tracking-wider flex items-center gap-1 py-2 hover:text-brand ${page === id ? "text-brand" : "text-charcoal"}`}>
                  {label} <I n="down" s={14} />
                </button>
                {shopMenu && (
                  <div className="absolute left-0 top-full bg-white border border-[#E5E5E5] shadow-lg min-w-[220px] py-2">
                    <button onClick={() => { goCategory("all"); setShopMenu(false); }} className="block w-full text-left px-4 py-2 text-xs font-semibold tracking-wide hover:bg-[#F7F7F7] hover:text-brand">ALL PRODUCTS</button>
                    {CATEGORIES.map((c) => (
                      <button key={c.id} onClick={() => { goCategory(c.id); setShopMenu(false); }} className="block w-full text-left px-4 py-2 text-xs font-semibold tracking-wide hover:bg-[#F7F7F7] hover:text-brand">{c.label}</button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button key={id} onClick={() => nav(id)} className={`text-[13px] font-bold tracking-wider py-2 hover:text-brand ${page === id ? "text-brand" : "text-charcoal"}`}>{label}</button>
            )
          )}
        </nav>
        <div className="flex items-center gap-2">
          <div className="relative">
            {searchOpen ? (
              <div className="flex items-center border border-[#E5E5E5] rounded">
                <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") { go("shop"); setSearchOpen(false); } }}
                  placeholder="Search products…" className="px-3 py-2 text-sm outline-none w-36 sm:w-56 rounded" />
                <button onClick={() => { setSearchOpen(false); setQuery(""); }} className="p-2" aria-label="Close search"><I n="x" s={16} /></button>
              </div>
            ) : (
              <button onClick={() => setSearchOpen(true)} className="p-2 hover:text-brand" aria-label="Search"><I n="search" /></button>
            )}
            {searchOpen && q && (
              <div className="absolute right-0 top-full mt-1 w-72 bg-white border border-[#E5E5E5] shadow-lg">
                {results.length === 0 && <div className="p-3 text-sm text-gray-500">No products found.</div>}
                {results.map((p) => (
                  <button key={p.id} onClick={() => { openProduct(p); setSearchOpen(false); setQuery(""); }} className="w-full text-left px-3 py-2 text-sm hover:bg-[#F7F7F7] flex justify-between">
                    <span className="font-semibold text-charcoal">{p.name}</span>
                    <span className="text-[10px] text-gray-400 self-center">{p.sub}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button onClick={openCart} className="relative p-2 hover:text-brand" aria-label="Open cart">
            <I n="bag" s={22} />
            <span className="absolute -top-0.5 -right-0.5 bg-brand text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">{cartCount}</span>
          </button>
          <button className="lg:hidden p-2" onClick={() => setMobile(!mobile)} aria-label="Menu"><I n={mobile ? "x" : "menu"} s={24} /></button>
        </div>
      </div>
      {mobile && (
        <div className="lg:hidden border-t border-[#E5E5E5] bg-white">
          {LINKS.map(([id, label]) => (
            <button key={id} onClick={() => nav(id)} className={`block w-full text-left px-6 py-3 text-sm font-bold tracking-wider border-b border-[#EAEAEA] ${page === id ? "text-brand" : "text-charcoal"}`}>{label}</button>
          ))}
        </div>
      )}
    </header>
  );
}

