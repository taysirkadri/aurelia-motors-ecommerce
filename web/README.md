# ORÉA MAISON — Web Storefront (`/web`)

> **Course:** ENSTA — SS/IA 2026 · Module **WAMD** · Proposed by **Dr. S. SENHADJI**  
> **Student Name:** `[YOUR FULL NAME]`  
> **Labs:** TD-TP 2 (React + Redux) & TD-TP 4 (Axios API & JWT Integration)

---

## Technologies Used
- **React 18** + **Vite 5** (pure JavaScript/JSX)
- **Redux Toolkit** (`@reduxjs/toolkit`) + **React-Redux** (`Provider`, `useSelector`, `useDispatch`)
- **Axios** (shared client with request/response interceptors)
- **Lucide React** (minimalist icon system)
- **Google Fonts:** `Cormorant Garamond` (editorial serif), `Syne` (monumental display sans), `Inter` (UI & tabular numerals), `JetBrains Mono` (metadata)

---

## Main React Components (`src/components/`)
| Component | Purpose |
|---|---|
| `Navbar.jsx` | Sticky glass hairline bar: brand, Collections, Manifesto, Sell a Piece, Search trigger, Wishlist & Bag counts, Dark/Light mode toggle, Sign In/Vault button, responsive mobile drawer |
| `HeroManifesto.jsx` | Thinkercare-inspired monumental statement (*"ORÉA IS NOT JEWELRY you wear. IT IS LEGACY you hold."*), mini-KPIs, and CTAs |
| `ScoreboardBand.jsx` | Animated count-up metrics band (`Pieces Curated`, `Verified Artisans`, `Carats Authenticated`, `Global Ateliers`) |
| `CollectionShowcase.jsx` | Live category tabs, search input, sort dropdown, shimmer skeleton loaders, and offline retry banner |
| `ProductCard.jsx` | `4:5` museum-grade jewelry card with material/purity label, stock cue, Wishlist heart, Quick View, and Add to Bag |
| `ProductDetailModal.jsx` | Editorial Quick View modal with provenance specs and instant Add to Bag / Wishlist actions |
| `CartDrawer.jsx` | Slide-over shopping bag with quantity `+/-`, remove, subtotal, complimentary insured delivery progress bar, and checkout preview |
| `WishlistDrawer.jsx` | Saved pieces shortlist with Move to Bag |
| `AuthModal.jsx` | Login / Register modal with inline validation, loading spinner, and friendly `401` / `409` / `429` error banners |
| `SellPieceModal.jsx` | **Atelier Vault Curator Studio**: protected drawer to create (`POST`), edit (`PUT`), and delete (`DELETE`) live MongoDB jewelry items |
| `Footer.jsx` | Pitch-black editorial footer, underline concierge form, `concierge@orea-maison.com`, Paris & Algiers addresses, gold bottom ticker |
| `Toast.jsx` | Transient confirmation feedback |

---

## Redux Toolkit Architecture (`src/store/`)
- `store.js` — configures `products`, `cart`, `favorites`, `auth`, and `ui` reducers.
- `slices/productsSlice.js` — `createAsyncThunk` actions:
  - `fetchProducts` (`GET /api/products`)
  - `fetchProductById` (`GET /api/products/:id`)
  - `createProduct` (`POST /api/products` — protected)
  - `updateProduct` (`PUT /api/products/:id` — protected)
  - `deleteProduct` (`DELETE /api/products/:id` — protected)
- `slices/authSlice.js` — `registerUser`, `loginUser`, `verifySession` (`GET /api/auth/me`), `logout` (synced to `localStorage`).
- `slices/cartSlice.js` — `addToCart`, `removeFromCart`, `incrementQuantity`, `decrementQuantity`, `clearCart` (synced to `localStorage`).
- `slices/favoritesSlice.js` — `toggleFavorite`, `clearFavorites` (synced to `localStorage`).
- `slices/uiSlice.js` — theme mode (`light` / `dark`), active drawer/modal, selected product, mobile menu, toast message.

---

## Axios API Integration (`src/api/axiosClient.js`)
- Base URL: `import.meta.env.VITE_API_URL || 'http://localhost:3000/api'` (automatically normalized to prevent double `/api/api/`).
- **Request interceptor:** attaches `Authorization: Bearer <token>` from `localStorage`.
- **Response interceptor:** formats `401`, `409`, `429`, `400`, `5xx`, and network/CORS errors cleanly.

---

## Installation & Run
```bash
cd web
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3000/api
npm run dev
```
Open the URL printed by Vite (typically `http://localhost:5173`).
