/* =====================  CART DRAWER  ===================== */
function CartDrawer({ open, onClose, items, setQty, remove, clear }) {
  const [mode, setMode] = useState("retail");
  const [checkout, setCheckout] = useState(false);
  const [done, setDone] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", address: "", gstin: "" });
  const [err, setErr] = useState("");
  const total = items.reduce((s, i) => s + i.size.price * i.qty, 0);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const inp = "mt-1 w-full border border-[#D5D5D5] p-2 text-sm font-normal outline-none focus:border-brand";

  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setErr("Please enter your name.");
    if (f.phone.replace(/\D/g, "").length < 10) return setErr("Please enter a valid 10-digit phone number.");
    if (!f.address.trim()) return setErr("Please enter delivery address with PIN code.");
    setErr("");
    const lines = items.map((i, n) => `${n + 1}. ${i.product.name} – ${i.size.label} × ${i.qty} @ ${inr(i.size.price)} = ${inr(i.size.price * i.qty)}`).join("\n");
    const text = `*${mode === "retail" ? "RETAIL ORDER" : "WHOLESALE / DISTRIBUTOR BULK QUOTE REQUEST"}* – ${COMPANY.legal}\n\n${lines}\n\nSubtotal (MRP): ${inr(total)}\n\nName: ${f.name}\nPhone: ${f.phone}\nDelivery Address / PIN: ${f.address}\n` + (f.gstin ? `GSTIN: ${f.gstin}\n` : "");
    window.open(waLink(text), "_blank");
    setDone(true); clear();
  };
  const close = () => { onClose(); setTimeout(() => { setCheckout(false); setDone(false); }, 300); };

  return (
    <>
      <div onClick={close} className={`fixed inset-0 z-50 bg-black/50 transition-opacity ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`} />
      <aside className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`} aria-hidden={!open}>
        <div className="flex items-center justify-between p-4 bg-charcoal text-white">
          <h2 className="font-bold tracking-wider text-sm">{checkout ? "CHECKOUT" : "YOUR CART"} ({items.length})</h2>
          <button onClick={close} aria-label="Close cart"><I n="x" /></button>
        </div>
        {done ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <I n="check" s={56} className="text-green-600" />
            <h3 className="font-bold text-lg mt-4">Request prepared!</h3>
            <p className="text-sm text-gray-500 mt-2">WhatsApp opened with your details. Please press Send there to confirm. We will contact you shortly.</p>
            <button onClick={close} className="mt-6 bg-brand text-white font-bold text-xs tracking-wider px-6 py-3">CONTINUE SHOPPING</button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray-500 text-sm p-8 text-center">Your cart is empty. Browse the shop and add some products.</div>
        ) : !checkout ? (
          <>
            <ul className="flex-1 overflow-y-auto divide-y divide-[#EAEAEA]">
              {items.map((i) => (
                <li key={i.key} className="p-4 flex gap-3">
                  <div className="w-20 h-20 shrink-0 border border-[#EAEAEA]"><PackShot product={i.product} sizeLabel={i.size.label} /></div>
                  <div className="flex-1">
                    <div className="font-bold text-sm">{i.product.name}</div>
                    <div className="text-xs text-gray-500">Pack: {i.size.label} • {inr(i.size.price)} each</div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#D5D5D5]">
                        <button className="p-1.5" onClick={() => setQty(i.key, i.qty - 1)} aria-label="Decrease"><I n="minus" s={12} /></button>
                        <span className="w-8 text-center text-sm">{i.qty}</span>
                        <button className="p-1.5" onClick={() => setQty(i.key, i.qty + 1)} aria-label="Increase"><I n="plus" s={12} /></button>
                      </div>
                      <div className="font-bold text-brand text-sm">{inr(i.size.price * i.qty)}</div>
                    </div>
                  </div>
                  <button onClick={() => remove(i.key)} className="text-gray-400 hover:text-brand self-start" aria-label="Remove"><I n="trash" s={16} /></button>
                </li>
              ))}
            </ul>
            <div className="p-4 border-t border-[#E5E5E5]">
              <div className="flex justify-between font-bold mb-3"><span>Subtotal (MRP)</span><span>{inr(total)}</span></div>
              <button onClick={() => setCheckout(true)} className="w-full bg-brand hover:bg-red-700 text-white font-bold text-xs tracking-wider py-3">PROCEED TO ORDER / ENQUIRY</button>
            </div>
          </>
        ) : (
          <form onSubmit={submit} className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {[["retail", "RETAIL ORDER"], ["wholesale", "WHOLESALE BULK QUOTE"]].map(([id, label]) => (
                <button type="button" key={id} onClick={() => setMode(id)} className={`py-2.5 text-[11px] font-bold tracking-wider border ${mode === id ? "bg-brand text-white border-brand" : "border-[#D5D5D5]"}`}>{label}</button>
              ))}
            </div>
            <label className="block text-xs font-bold tracking-wide">Full Name *<input value={f.name} onChange={set("name")} className={inp} /></label>
            <label className="block text-xs font-bold tracking-wide">Phone / WhatsApp *<input type="tel" value={f.phone} onChange={set("phone")} className={inp} /></label>
            <label className="block text-xs font-bold tracking-wide">Delivery Address & PIN *<textarea rows={3} value={f.address} onChange={set("address")} className={inp} /></label>
            <label className="block text-xs font-bold tracking-wide">GSTIN (optional{mode === "wholesale" ? ", for B2B" : ""})<input value={f.gstin} onChange={set("gstin")} className={inp} /></label>
            <div className="flex justify-between font-bold text-sm border-t pt-3"><span>Subtotal (MRP)</span><span>{inr(total)}</span></div>
            {err && <div className="text-sm text-red-600">{err}</div>}
            <button type="submit" className="w-full bg-brand hover:bg-red-700 text-white font-bold text-xs tracking-wider py-3">{mode === "retail" ? "SUBMIT RETAIL ORDER" : "REQUEST BULK QUOTE"} VIA WHATSAPP</button>
            <button type="button" onClick={() => setCheckout(false)} className="w-full text-xs font-semibold text-gray-500 hover:text-brand">← Back to cart</button>
          </form>
        )}
      </aside>
    </>
  );
}

