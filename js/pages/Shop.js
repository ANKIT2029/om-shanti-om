/* =====================  SHOP  ===================== */
function Shop({ go, category, setCategory, query, setQuery, openProduct }) {
  const [range, setRange] = useState([0, MAX_PRICE]);
  const [applied, setApplied] = useState([0, MAX_PRICE]);
  const [sort, setSort] = useState("default");
  const [view, setView] = useState("grid");
  const [perPage, setPerPage] = useState(12);
  const [pageNo, setPageNo] = useState(1);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => { setPageNo(1); }, [category, applied, query, sort, perPage]);
  const apply = () => { setApplied(range); setDrawer(false); };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) =>
      (category === "all" || p.cat === category) && p.max >= applied[0] && p.min <= applied[1] &&
      (!q || (p.name + " " + p.sub).toLowerCase().includes(q)));
    const s = {
      popularity: (a, b) => b.pop - a.pop, latest: (a, b) => b.order - a.order,
      "price-asc": (a, b) => a.min - b.min, "price-desc": (a, b) => b.min - a.min,
    }[sort];
    return s ? [...list].sort(s) : list;
  }, [category, applied, query, sort]);

  const size = perPage === "all" ? filtered.length || 1 : perPage;
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const shown = filtered.slice((pageNo - 1) * size, pageNo * size);
  const title = category === "all" ? "PRODUCTS RANGE" : CATEGORIES.find((c) => c.id === category).label;

  const sidebar = (
    <SidebarFilters category={category} setCategory={(c) => { setCategory(c); setDrawer(false); }} range={range} setRange={setRange} onApply={apply} openProduct={openProduct} />
  );
  return (
    <>
      <PageBanner title={title} go={go} crumbs={[{ label: "Products", page: "shop" }]} />
      <div className="max-w-7xl mx-auto px-4 py-10 flex gap-8">
        <aside className="hidden lg:block w-1/4 shrink-0">{sidebar}</aside>
        {drawer && (
          <div className="fixed inset-0 z-50 bg-black/50 lg:hidden" onClick={() => setDrawer(false)}>
            <div className="bg-white w-80 max-w-[85%] h-full overflow-y-auto p-5" onClick={(e) => e.stopPropagation()}>
              <button className="mb-4 ml-auto block" onClick={() => setDrawer(false)} aria-label="Close filters"><I n="x" s={24} /></button>
              {sidebar}
            </div>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 border border-[#E5E5E5] p-3 mb-6">
            <button className="lg:hidden flex items-center gap-1 text-xs font-bold border border-[#D5D5D5] px-3 py-2" onClick={() => setDrawer(true)}><I n="sliders" s={14} /> FILTERS</button>
            <div className="flex gap-1">
              {[["grid", "grid"], ["list", "list"]].map(([v, ic]) => (
                <button key={v} onClick={() => setView(v)} aria-label={`${v} view`} className={`p-2 border ${view === v ? "border-brand text-brand" : "border-[#D5D5D5] text-gray-500"}`}><I n={ic} s={18} /></button>
              ))}
            </div>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="border border-[#D5D5D5] text-sm px-3 py-2 outline-none" aria-label="Sort">
              <option value="default">Default sorting</option>
              <option value="popularity">Sort by popularity</option>
              <option value="latest">Sort by latest</option>
              <option value="price-asc">Sort by price: low to high</option>
              <option value="price-desc">Sort by price: high to low</option>
            </select>
            <div className="ml-auto flex items-center gap-2 text-xs font-bold">
              VIEW:
              {[12, 24, "all"].map((n) => (
                <button key={n} onClick={() => setPerPage(n)} className={`uppercase ${perPage === n ? "text-brand underline" : "text-gray-500 hover:text-brand"}`}>{n}</button>
              ))}
            </div>
          </div>
          {query.trim() && (<div className="mb-4 text-sm">Search results for “<b>{query}</b>” <button className="text-brand ml-2 underline" onClick={() => setQuery("")}>clear</button></div>)}
          {shown.length === 0 ? (
            <div className="text-center py-20 text-gray-500">No products match your filters.</div>
          ) : (
            <div className={view === "grid" ? "grid sm:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-5"}>
              {shown.map((p) => <ProductCard key={p.id} product={p} onOpen={openProduct} list={view === "list"} />)}
            </div>
          )}
          {pages > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => setPageNo(n)} className={`w-10 h-10 border text-sm font-semibold ${n === pageNo ? "bg-brand border-brand text-white" : "border-[#D5D5D5] hover:border-brand hover:text-brand"}`}>{n}</button>
              ))}
              {pageNo < pages && <button onClick={() => setPageNo(pageNo + 1)} className="w-10 h-10 border border-[#D5D5D5] hover:border-brand hover:text-brand" aria-label="Next page">→</button>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

