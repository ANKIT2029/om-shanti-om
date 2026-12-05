/* =====================  HOME  ===================== */
function HeroBanner({ go, goCategory, openProduct }) {
  const pick = (id) => PRODUCTS.find((p) => p.id === id);
  const featured = ["haldi", "mustard", "besan", "garam", "wheat", "jeera"].map(pick);
  const catImg = { masala: pick("garam"), aata: pick("wheat"), oil: pick("mustard") };
  const highlights = [
    ["shield", "Quality Tested", "Every batch checked for purity and freshness."],
    ["leaf", "Farm-Sourced", "Selected grains, spices and seeds."],
    ["award", "FSSAI Compliant", "Hygienic manufacturing standards."],
    ["truck", "Retail & Wholesale", "Packs from 100g to 25kg and 15L tins."],
  ];
  return (
    <>
      <section className="bg-charcoal relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block bg-brand text-white text-xs font-bold tracking-widest px-3 py-1 mb-5">MANUFACTURER • WHOLESALER • RETAILER</span>
            <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight">
              Om Shanti Om Pvt. Ltd.
              <span className="block text-brand mt-2 text-xl md:text-3xl">Pure Spices, Aata, Besan & Edible Oils from Koderma, Jharkhand</span>
            </h1>
            <p className="text-gray-300 mt-5 max-w-lg">Honest quality for every kitchen — from your daily masala to bulk packs for shops and distributors.</p>
            <div className="flex gap-3 mt-8 flex-wrap">
              <button onClick={() => goCategory("all")} className="bg-brand hover:bg-red-700 text-white font-bold text-sm tracking-wider px-7 py-3">SHOP NOW</button>
              <button onClick={() => go("network")} className="border border-white text-white hover:bg-white hover:text-charcoal font-bold text-sm tracking-wider px-7 py-3">BECOME A DEALER</button>
            </div>
          </div>
          <div className="hidden md:grid grid-cols-3 gap-3">
            {["garam", "mustard", "wheat"].map((id) => (<div key={id} className="bg-white rounded overflow-hidden"><PackShot product={pick(id)} /></div>))}
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-center text-2xl font-bold uppercase tracking-wide">Featured Categories</h2>
        <div className="w-14 h-1 bg-brand mx-auto mt-3 mb-8" />
        <div className="grid sm:grid-cols-3 gap-6">
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => goCategory(c.id)} className="group border border-[#E5E5E5] hover:border-brand text-left transition">
              <PackShot product={catImg[c.id]} />
              <div className="p-4 flex items-center justify-between">
                <div><div className="font-bold tracking-wide text-sm">{c.label}</div><div className="text-xs text-gray-500">{c.sub}</div></div>
                <span className="text-brand text-xs font-bold group-hover:underline">VIEW →</span>
              </div>
            </button>
          ))}
        </div>
      </section>
      <section className="bg-[#F7F7F7] py-12">
        <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map(([icon, t, d]) => (
            <div key={t} className="bg-white border border-[#EAEAEA] p-6 text-center">
              <I n={icon} s={34} className="mx-auto text-brand" />
              <h3 className="font-bold mt-3 uppercase text-sm tracking-wide">{t}</h3>
              <p className="text-sm text-gray-500 mt-1">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-center text-2xl font-bold uppercase tracking-wide">Best Sellers</h2>
        <div className="w-14 h-1 bg-brand mx-auto mt-3 mb-8" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => <ProductCard key={p.id} product={p} onOpen={openProduct} />)}
        </div>
      </section>
    </>
  );
}

