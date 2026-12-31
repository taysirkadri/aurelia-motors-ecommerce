# ORÉA MAISON — Luxury Fine Jewelry Full-Stack E-Commerce

> **Course:** ENSTA — SS/IA 2026 · Module **WAMD** (Web & Mobile Application Development)  
> **Instructor:** Proposed by **Dr. S. SENHADJI**  
> **Student Name:** `kadri taysir `  
> **Store / Brand:** **ORÉA MAISON** — Haute Joaillerie & Horlogerie (`Paris · Algiers`)

---

## Overview

**ORÉA MAISON** is an ultra-luxury fine jewelry buy-and-sell platform spanning a **Node.js / Express / MongoDB** REST API (`/backend`), a **React + Vite + Redux Toolkit** editorial web storefront (`/web`), and a **React Native (Expo SDK 58)** mobile application (`/mobile`).

The visual identity blends stark Swiss brutalist-editorial authority (alternating white, concrete gray, and obsidian bands, hairline rules, bold display sans + italic serif + technical monospace) with champagne-gold (`#B89B5E`) accents.

---
## Live Deployment & Repository
- **Live Luxury Web Flagship:** https://web-weld-delta-51.vercel.app/
- **Live REST API (Products):** https://orea-luxury-ecommerce.onrender.com/api/products
- **GitHub Repository:** https://github.com/taysirkadri/aurelia-motors-ecommerce
----
## Repository Structure

```text
orea-luxury-ecommerce/
├── backend/                          # TD-TP 3: Express + MongoDB + JWT REST API
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/                   # authMiddleware, rateLimiter, errorHandler
│   ├── models/                       # Product, User
│   ├── routes/                       # authRoutes, productRoutes
│   ├── seed.js                       # 12 verified luxury jewelry pieces
│   ├── server.js
│   ├── OREA_Maison_Postman_Collection.json
│   └── README.md
├── web/                              # TD-TP 2 & 4: React (Vite) + Redux Toolkit + Axios
│   ├── src/
│   │   ├── api/axiosClient.js
│   │   ├── components/
│   │   ├── data/initialProducts.js
│   │   └── store/                    # store.js + 5 slices
│   └── README.md
├── mobile/                           # TD-TP 5: React Native + Expo SDK 58
│   ├── src/
│   │   ├── api/client.js
│   │   ├── config/api.js
│   │   ├── context/StoreContext.js
│   │   ├── navigation/RootNavigator.js
│   │   ├── screens/                  # 6 screens
│   │   └── theme/theme.js
│   └── README.md
├── .gitignore
└── README.md
```

---

## Technologies Used

| Layer | Stack |
|---|---|
| **Backend (`/backend`)** | Node.js, Express 4, MongoDB, Mongoose 8, bcryptjs, jsonwebtoken, express-rate-limit, cors, dotenv, nodemon |
| **Web (`/web`)** | React 18, Vite 5, Redux Toolkit, React-Redux, Axios, Lucide React, Google Fonts (`Cormorant Garamond`, `Syne`, `Inter`, `JetBrains Mono`) |
| **Mobile (`/mobile`)** | React Native `0.88`, Expo SDK `58`, React `19.3`, React Navigation v7 (Native Stack + Bottom Tabs), Axios, AsyncStorage, `@expo/vector-icons` |

---

## Quick Start (All 3 Apps)

### 1. Start Backend (`http://localhost:3000`)
```bash
cd backend
npm install
cp .env.example .env   # Add your MONGODB_URI and JWT_SECRET
npm run seed           # Seeds 12 ORÉA MAISON jewelry pieces
npm run dev
```

### 2. Start Web Storefront (`http://localhost:5173` or next free port)
```bash
cd web
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3000/api
npm run dev
```

### 3. Start Mobile App (Expo Go — SDK 58)
```bash
cd mobile
npm install
npx expo install --fix
npx expo start --clear
```
- Update `mobile/src/config/api.js` with your PC's Wi-Fi IPv4 address if testing on a physical Android phone.

---

## Lab Deliverables Index

- **TD-TP 2 & 4 (Web + Redux + Axios Integration):** See [`web/README.md`](./web/README.md)
- **TD-TP 3 (Backend REST API + JWT + Rate Limit + OAuth 2.0 Notes):** See [`backend/README.md`](./backend/README.md) & [`backend/OREA_Maison_Postman_Collection.json`](./backend/OREA_Maison_Postman_Collection.json)
- **TD-TP 5 (React Native Expo Mobile App):** See [`mobile/README.md`](./mobile/README.md)

---

## Security & Git Hygiene
- `.gitignore` excludes `node_modules/`, `.env`, `.env.*` (`!.env.example`), `dist/`, `build/`, and `.expo/` at the root and in every subproject.
- No secrets or JWT keys are hardcoded anywhere in the codebase.
