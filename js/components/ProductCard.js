/* =====================  PRODUCT CARD  ===================== */
function ProductCard({ product, onOpen, list = false }) {
  return (
    <div className={`group border border-[#EAEAEA] bg-white hover:shadow-md transition ${list ? "flex flex-col sm:flex-row" : ""}`}>
      <button onClick={() => onOpen(product)} className={`block overflow-hidden ${list ? "sm:w-56 shrink-0" : "w-full"}`} aria-label={`View ${product.name}`}>
        <div className="group-hover:scale-105 transition-transform duration-300"><PackShot product={product} /></div>
      </button>
      <div className={`p-4 flex flex-col ${list ? "flex-1 justify-center" : "text-center items-center"}`}>
        <div className="text-[11px] tracking-widest text-gray-400 font-semibold">{catLabel(product.cat)}</div>
        <button onClick={() => onOpen(product)} className="font-bold text-[#333] mt-1 hover:text-brand text-left">
          <span className={list ? "" : "text-center block"}>{product.name} <span className="font-normal text-gray-500 text-sm">({product.sub})</span></span>
        </button>
        {list && <p className="text-sm text-gray-500 mt-2 max-w-xl">{product.desc}</p>}
        <div className="text-brand font-semibold mt-2">{inr(product.min)} – {inr(product.max)}</div>
        <button onClick={() => onOpen(product)} className="mt-3 border border-charcoal text-charcoal hover:bg-brand hover:border-brand hover:text-white text-xs font-bold tracking-wider px-6 py-2.5 transition">SELECT OPTIONS</button>
      </div>
    </div>
  );
}

