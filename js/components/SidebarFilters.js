/* =====================  SIDEBAR  ===================== */
function SidebarFilters({ category, setCategory, range, setRange, onApply, openProduct }) {
  const [lo, hi] = range;
  const count = (id) => (id === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === id).length);
  const pct = (v) => (v / MAX_PRICE) * 100;
  const featured = FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id));
  const H = ({ children }) => <h3 className="font-bold uppercase tracking-wider text-sm border-b-2 border-brand pb-2 mb-4">{children}</h3>;
  return (
    <div className="space-y-8">
      <div>
        <H>Filter By Price</H>
        <div className="dual-range mb-3">
          <div className="track" />
          <div className="fill" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
          <input type="range" min={0} max={MAX_PRICE} step={50} value={lo} aria-label="Minimum price" onChange={(e) => setRange([Math.min(Number(e.target.value), hi - 50), hi])} />
          <input type="range" min={0} max={MAX_PRICE} step={50} value={hi} aria-label="Maximum price" onChange={(e) => setRange([lo, Math.max(Number(e.target.value), lo + 50)])} />
        </div>
        <div className="flex items-center justify-between mt-4 gap-2">
          <button onClick={onApply} className="bg-brand hover:bg-red-700 text-white text-xs font-bold tracking-wider px-5 py-2">FILTER</button>
          <span className="text-xs text-gray-600 font-semibold">PRICE: ₹{lo.toLocaleString("en-IN")} — ₹{hi.toLocaleString("en-IN")}</span>
        </div>
      </div>
      <div>
        <H>Product Categories</H>
        <ul className="space-y-1">
          {[{ id: "all", label: "ALL PRODUCTS" }, ...CATEGORIES].map((c) => {
            const active = category === c.id;
            return (
              <li key={c.id}>
                <button onClick={() => setCategory(c.id)} className="w-full flex items-center justify-between py-2 group">
                  <span className="flex items-center gap-3">
                    <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${active ? "border-brand" : "border-gray-300"}`}>{active && <span className="w-2 h-2 rounded-full bg-brand" />}</span>
                    <span className={`text-xs font-bold tracking-wide group-hover:text-brand ${active ? "text-brand" : "text-charcoal"}`}>{c.label}</span>
                  </span>
                  <span className={`text-[11px] font-semibold rounded-full px-2.5 py-0.5 ${active ? "bg-brand text-white" : "bg-[#F0F0F0] text-gray-600"}`}>{count(c.id)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <H>Top Rated Products</H>
        <ul className="space-y-4">
          {featured.map((p) => (
            <li key={p.id}>
              <button onClick={() => openProduct(p)} className="flex gap-3 items-center text-left group">
                <div className="w-[60px] h-[60px] shrink-0 border border-[#EAEAEA] overflow-hidden"><PackShot product={p} /></div>
                <div>
                  <div className="text-sm font-bold group-hover:text-brand">{p.name}</div>
                  <div className="text-xs text-brand font-semibold">{inr(p.min)} – {inr(p.max)}</div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

