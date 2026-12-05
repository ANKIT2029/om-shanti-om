/* =====================  PAGE BANNER  ===================== */
function PageBanner({ title, go, crumbs = [] }) {
  return (
    <section className="bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 py-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-white text-2xl sm:text-3xl font-bold uppercase tracking-wide">{title}</h1>
        <div className="flex items-center gap-1.5 text-xs text-gray-300 uppercase tracking-wide flex-wrap">
          <button onClick={() => go("home")} aria-label="Home"><I n="home" s={14} /></button>
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5"><I n="right" s={12} />
              {c.page ? <button onClick={() => go(c.page)} className="hover:text-white">{c.label}</button> : <span className="text-white">{c.label}</span>}
            </span>
          ))}
          <I n="right" s={12} /><span className="text-white">{title}</span>
        </div>
      </div>
    </section>
  );
}

