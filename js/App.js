/* =====================  APP  ===================== */
const PAGES = ["home", "shop", "about", "network", "quality", "contact", "terms", "privacy"];
const TITLES = { home: "Om Shanti Om Pvt. Ltd. — Spices, Aata, Besan & Edible Oils", shop: "Products Range", about: "About Us", network: "Our Network", quality: "Quality & Compliance", contact: "Contact Us", terms: "Terms & Conditions", privacy: "Privacy Policy" };
const CART_KEY = "oso_cart_v1";
const parseHash = () => { const h = window.location.hash.replace(/^#\/?/, ""); return PAGES.includes(h) ? h : "home"; };
const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return saved.map(({ id, sizeLabel, qty }) => {
      const product = PRODUCTS.find((p) => p.id === id);
      const size = product && product.sizes.find((s) => s.label === sizeLabel);
      return product && size && qty > 0 ? { key: `${id}|${sizeLabel}`, product, size, qty } : null;
    }).filter(Boolean);
  } catch (e) { return []; }
};

function App() {
  const [page, setPage] = useState(parseHash);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(null);
  const [cart, setCart] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const onHash = () => { setPage(parseHash()); window.scrollTo({ top: 0 }); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const go = useCallback((p) => {
    if (window.location.hash === `#/${p}`) window.scrollTo({ top: 0 });
    else window.location.hash = `/${p}`;
  }, []);
  const goCategory = useCallback((c) => { setCategory(c); setQuery(""); go("shop"); }, [go]);

  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart.map((i) => ({ id: i.product.id, sizeLabel: i.size.label, qty: i.qty })))); } catch (e) {}
  }, [cart]);
  useEffect(() => { document.title = TITLES[page]; }, [page]);
  useEffect(() => { document.body.style.overflow = modal || cartOpen ? "hidden" : ""; }, [modal, cartOpen]);

  const addToCart = (product, size, qty) => {
    const key = `${product.id}|${size.label}`;
    setCart((c) => {
      const found = c.find((i) => i.key === key);
      return found ? c.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i)) : [...c, { key, product, size, qty }];
    });
    setCartOpen(true);
  };
  const setQty = (key, qty) => setCart((c) => (qty < 1 ? c.filter((i) => i.key !== key) : c.map((i) => (i.key === key ? { ...i, qty } : i))));
  const remove = (key) => setCart((c) => c.filter((i) => i.key !== key));
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const closeModal = useCallback(() => setModal(null), []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar page={page} go={go} goCategory={goCategory} cartCount={cartCount} openCart={() => setCartOpen(true)} query={query} setQuery={setQuery} openProduct={setModal} />
      <main className="flex-1">
        {page === "home" && <HeroBanner go={go} goCategory={goCategory} openProduct={setModal} />}
        {page === "shop" && <Shop go={go} category={category} setCategory={setCategory} query={query} setQuery={setQuery} openProduct={setModal} />}
        {page === "about" && <About go={go} />}
        {page === "network" && <Network go={go} />}
        {page === "quality" && <Quality go={go} />}
        {page === "contact" && <Contact go={go} />}
        {(page === "terms" || page === "privacy") && <Legal go={go} kind={page} />}
      </main>
      <Footer go={go} goCategory={goCategory} />
      <WhatsAppFab />
      <ProductModal product={modal} onClose={closeModal} addToCart={addToCart} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} items={cart} setQty={setQty} remove={remove} clear={() => setCart([])} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
