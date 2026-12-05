/* =====================  PRODUCT MODAL  ===================== */
function ProductModal({ product, onClose, addToCart }) {
  const [sizeIdx, setSizeIdx] = useState(1);
  const [qty, setQty] = useState(1);
  useEffect(() => { setSizeIdx(1); setQty(1); }, [product && product.id]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (!product) return null;
  const size = product.sizes[sizeIdx];
  const msg = `Hello ${COMPANY.legal}, I would like to order / enquire:\nProduct: ${product.name} (${product.sub})\nPacking Size: ${size.label}\nQuantity: ${qty}\nMRP: ${inr(size.price)} per pack (Total ${inr(size.price * qty)})\nSKU: ${size.sku}`;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={onClose} role="dialog" aria-modal="true">
      <div className="bg-white max-w-4xl w-full max-h-[92vh] overflow-y-auto relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 z-10 bg-white rounded-full p-1.5 shadow hover:text-brand" aria-label="Close"><I n="x" /></button>
        <div className="grid md:grid-cols-2">
          <PackShot product={product} sizeLabel={size.label} />
          <div className="p-6 md:p-8">
            <div className="text-[11px] tracking-widest text-gray-400 font-semibold">{catLabel(product.cat)}</div>
            <h2 className="text-2xl font-bold mt-1">{product.name}</h2>
            <div className="text-sm text-gray-500">{product.sub}</div>
            <div className="text-3xl font-bold text-brand mt-4">{inr(size.price)}</div>
            <div className="text-xs text-gray-400">MRP inclusive of all taxes • SKU: {size.sku}</div>
            <p className="text-sm text-gray-600 mt-4">{product.desc}</p>
            <dl className="text-sm mt-4 space-y-1.5">
              <div className="flex gap-2"><dt className="font-bold w-24 shrink-0">Brand:</dt><dd>Om Shanti Om</dd></div>
              <div className="flex gap-2"><dt className="font-bold w-24 shrink-0">Category:</dt><dd>{catLabel(product.cat)}</dd></div>
              <div className="flex gap-2"><dt className="font-bold w-24 shrink-0">Shelf Life:</dt><dd>{product.shelfLife} from packaging</dd></div>
              <div className="flex gap-2 items-center"><dt className="font-bold w-24 shrink-0">FSSAI:</dt>
                <dd className="flex items-center gap-2">
                  <span className="inline-flex w-5 h-5 border-2 border-[#2E7D32] items-center justify-center" title="Vegetarian"><span className="w-2.5 h-2.5 rounded-full bg-[#2E7D32]" /></span>
                  Veg • Lic. {COMPANY.fssai}
                </dd>
              </div>
            </dl>
            <div className="mt-5">
              <div className="text-xs font-bold tracking-wider mb-2">PACKAGING SIZE</div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s, i) => (
                  <button key={s.label} onClick={() => setSizeIdx(i)} className={`px-3 py-1.5 text-sm border font-semibold ${i === sizeIdx ? "bg-brand border-brand text-white" : "border-[#D5D5D5] hover:border-brand"}`}>{s.label}</button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 mt-5 flex-wrap">
              <div className="flex items-center border border-[#D5D5D5]">
                <button className="p-2.5 hover:text-brand" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease"><I n="minus" s={14} /></button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button className="p-2.5 hover:text-brand" onClick={() => setQty(qty + 1)} aria-label="Increase"><I n="plus" s={14} /></button>
              </div>
              <button onClick={() => { addToCart(product, size, qty); onClose(); }} className="flex-1 min-w-[140px] bg-brand hover:bg-red-700 text-white font-bold text-xs tracking-wider py-3 flex items-center justify-center gap-2">
                <I n="bag" s={16} /> ADD TO CART
              </button>
            </div>
            <a href={waLink(msg)} target="_blank" rel="noreferrer" className="mt-3 w-full border-2 border-[#25D366] text-[#128C4A] hover:bg-[#25D366] hover:text-white font-bold text-xs tracking-wider py-3 flex items-center justify-center gap-2 transition">
              <I n="msg" s={16} /> ORDER / BULK ENQUIRE ON WHATSAPP
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

