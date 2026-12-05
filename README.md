# Om Shanti Om Pvt. Ltd. — Website

Spices, Aata, Besan & Edible Oils catalogue site (React + Tailwind via CDN, no build step).

## Run locally
Browsers block loading the JSX files over `file://`, so use a local server:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deploy on GitHub Pages
Push to GitHub → Settings → Pages → Deploy from branch `main` / root.

## Structure
- `index.html` – entry page
- `css/style.css` – custom styles
- `js/data/` – company info and product data
- `js/components/` – reusable UI (Navbar, Footer, Cart, Modal…)
- `js/pages/` – Home, Shop, About/Network/Quality/Contact/Legal
- `js/App.js` – routing, cart state, app render
# om-shanti-om
