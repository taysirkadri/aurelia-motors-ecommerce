# ORÉA MAISON — Mobile Application (`/mobile`)

> **Course:** ENSTA — SS/IA 2026 · Module **WAMD** · Proposed by **Dr. S. SENHADJI**  
> **Student Name:** `[YOUR FULL NAME]`  
> **Lab:** TD-TP 5 — React Native (Expo Go) Connected to REST API

---

## Technologies Used
- **React Native `0.88.0`** + **Expo SDK `58`** (`~58.0.0`, JavaScript only — 100% Expo Go compatible)
- **React `19.3.0`**
- **React Navigation v7** (`@react-navigation/native`, `native-stack`, `bottom-tabs`)
- **Axios** (shared client reading JWT from `AsyncStorage`)
- **@react-native-async-storage/async-storage** (persists JWT session, bag, and favorites)
- **react-native-safe-area-context** & **react-native-screens**
- **@expo/vector-icons** (`Ionicons`)

---

## Screens & Features (`src/screens/`)
| Screen | Features |
|---|---|
| `ProductsScreen.js` | Live catalog from `GET /api/products`, horizontal category pills, search bar, pull-to-refresh, `ActivityIndicator`, network error state with Retry button |
| `ProductDetailsScreen.js` | Full-bleed luxury photography, material/purity & stock badge, story/description, Add to Bag with instant confirmation, favorite toggle |
| `CartScreen.js` | Bag items list, quantity `+/-`, remove item, live total, luxury reservation confirmation modal |
| `LoginScreen.js` | JWT login (`POST /api/auth/login`), inline `401` / `429` error banners, loading indicator, `KeyboardAvoidingView`, guest browsing option |
| `RegisterScreen.js` | JWT registration (`POST /api/auth/register`), inline `400` / `409` validation banners, loading indicator, `KeyboardAvoidingView` |
| `CuratorScreen.js` | Protected **Atelier Vault**: when authenticated, list new jewelry (`POST /api/products`), remove listings (`DELETE /api/products/:id`), and log out; includes `KeyboardAvoidingView` |

---

## Configuring the API Base URL (`src/config/api.js`)
No separate backend or database is created — the mobile app connects directly to `/backend`.

Edit `mobile/src/config/api.js`:
- **Android Emulator (default):**
  ```js
  export const BASE_URL = 'http://10.0.2.2:3000/api';
  ```
- **Physical Android Phone via Expo Go (same Wi-Fi network):**
  Run `ipconfig` (Windows) or `ifconfig` (Mac/Linux) to get your PC's IPv4 address, then set:
  ```js
  export const BASE_URL = 'http://<YOUR_PC_LOCAL_IP>:3000/api';
  ```
*(Make sure `/backend` is running — it listens on `0.0.0.0:3000` for LAN access.)*

---

## Installation & Running on Expo Go / Android Emulator
```bash
cd mobile
npm install
npx expo install --fix
npx expo-doctor
npx expo start --clear
```
- **Physical Phone:** Install **Expo Go (SDK 58)** from the Play Store and scan the QR code printed in the terminal.
- **Android Emulator:** Press `a` in the Expo CLI terminal.
