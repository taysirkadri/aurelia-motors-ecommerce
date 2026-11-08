# ORÉA MAISON — Backend REST API (`/backend`)

> **Course:** ENSTA — SS/IA 2026 · Module **WAMD** · Proposed by **Dr. S. SENHADJI**  
> **Student Name:** `[YOUR FULL NAME]`  
> **Lab:** TD-TP 3 — Node.js, Express, MongoDB, JWT Authentication & Rate Limiting

---

## Technologies Used
- **Node.js** + **Express 4**
- **MongoDB** + **Mongoose 8**
- **bcryptjs** (password hashing with 12 salt rounds)
- **jsonwebtoken** (signed Bearer JWT, 7-day expiry)
- **express-rate-limit** (login brute-force protection)
- **cors** (allows any `localhost:*` / `127.0.0.1:*` origin during development + `CLIENT_URL`)
- **dotenv** & **nodemon**

---

## Database Models

### `User` (`models/User.js`)
| Field | Type | Rules |
|---|---|---|
| `name` | String | Required, trimmed, max 100 chars |
| `email` | String | Required, unique, lowercase, valid format |
| `password` | String | Required, min 8 chars, hashed via `bcryptjs`, `select: false` |
| `role` | String | Enum: `['user', 'admin']`, default `'user'` |
| `timestamps` | Date | `createdAt`, `updatedAt` |

### `Product` (`models/Product.js`)
| Field | Type | Rules |
|---|---|---|
| `name` | String | Required, trimmed, max 140 chars |
| `category` | String | Enum: `['Rings', 'Necklaces', 'Bracelets', 'Earrings', 'Timepieces']` |
| `description` | String | Required, trimmed |
| `price` | Number | Required, min `0` |
| `stock` | Number | Required, min `0`, default `0` |
| `material` | String | Required, trimmed |
| `purity` | String | Required, trimmed (e.g., `18K Solid Gold (750)`) |
| `imageUrl` | String | Required, trimmed high-res URL |
| `featured` | Boolean | Default `false` |
| `timestamps` | Date | `createdAt`, `updatedAt` |

---

## API Endpoints & Access Requirements

| Method | Endpoint | Access | Query / Body | Expected Status Codes |
|---|---|---|---|---|
| `GET` | `/api/health` | Public | — | `200` |
| `POST` | `/api/auth/register` | Public | `{ name, email, password }` | `201`, `400`, `409` |
| `POST` | `/api/auth/login` | Public (Rate Limited) | `{ email, password }` | `200`, `400`, `401`, `429` |
| `GET` | `/api/auth/me` | Protected (`Bearer JWT`) | — | `200`, `401` |
| `GET` | `/api/products` | Public | `?category=`, `?search=`, `?sort=` | `200` |
| `GET` | `/api/products/:id` | Public | — | `200`, `400`, `404` |
| `POST` | `/api/products` | Protected (`Bearer JWT`) | Product JSON payload | `201`, `400`, `401` |
| `PUT` | `/api/products/:id` | Protected (`Bearer JWT`) | Partial product updates | `200`, `400`, `401`, `404` |
| `DELETE` | `/api/products/:id` | Protected (`Bearer JWT`) | — | `200`, `400`, `401`, `404` |

Supported `sort` values: `price_asc`, `price_desc`, `name_asc`, `name_desc`, `newest`, `oldest`.

---

## JWT Authentication Workflow
1. Client registers (`POST /api/auth/register`) or logs in (`POST /api/auth/login`).
2. Server verifies password hash via `bcryptjs.compare()`, then signs a JWT containing `{ id, email, role }` using `process.env.JWT_SECRET` (never hardcoded).
3. Client sends the token on protected routes:
   ```http
   Authorization: Bearer <your_jwt_token>
   ```
4. `middleware/authMiddleware.js` validates the signature, checks expiration, loads the user from MongoDB, and attaches `req.user`.
5. `GET /api/auth/me` can be called anytime to verify an existing token and fetch the current user profile.

---

## Rate Limiting Rules
- `middleware/rateLimiter.js` wraps `POST /api/auth/login` with **`express-rate-limit`**:
  - Window: **15 minutes** (`15 * 60 * 1000` ms)
  - Max requests per IP: **5**
  - Standard `RateLimit-*` headers enabled
  - Exceeding the limit returns **HTTP `429 Too Many Requests`** with a clear JSON message.

---

## OAuth 2.0 / RFC 6750 Testing Guide
- `authMiddleware.js` strictly follows the **RFC 6750 Bearer Token** specification (`Authorization: Bearer <token>`).
- To test with **Postman**:
  1. Import [`OREA_Maison_Postman_Collection.json`](./OREA_Maison_Postman_Collection.json).
  2. Run **Login (Valid Credentials)** — a test script automatically stores the returned JWT in `{{token}}`.
  3. All protected requests (`POST`, `PUT`, `DELETE`, `GET /api/auth/me`) inherit `Authorization: Bearer {{token}}`.
  4. To extend with an external OAuth 2.0 / OIDC provider (Google, Auth0), validate `iss`, `aud`, and the provider JWKS signature inside `authMiddleware.js` before mapping `sub` to a `User`.

---

## Installation, `.env` Configuration & Run

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_strong_random_secret
```

Seed the database with 12 ORÉA MAISON pieces and start the server:
```bash
npm run seed
npm run dev
```

The server binds to `0.0.0.0:3000` so both localhost web clients and mobile devices on the same Wi-Fi can reach it.
