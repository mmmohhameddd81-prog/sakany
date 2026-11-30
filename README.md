# SAKANY | سكني

**Find Your Place. Feel at Home.**

A complete, production-ready accommodation platform for Egyptian students and people moving away from home. Built with React + Vite, Firebase Authentication, Cloud Firestore, Context API and plain CSS. Available in English and Arabic (full RTL).

---

## 1. What is included

- Premium responsive landing page with search, featured homes, cities, benefits and clearly-labelled demo testimonials.
- Property discovery with search, city / price / type / bedroom / furnishing filters and price sorting.
- Property details page with gallery, facilities, location, inquiry form and related properties.
- Firebase Email/Password authentication: register, login, logout, persistent sessions, password reset, form validation and friendly error messages.
- Nested account area: overview, profile, inquiries, favorites and settings — protected by Firebase Auth **and** Firestore rules.
- Favorites with localStorage persistence and account synchronisation through `favorites/{uid}/items/{propertyId}`.
- Real-time Firestore listeners for favorites and inquiries.
- Full English ↔ Arabic switch with `dir="rtl"`, Arabic typography, translated content and Arabic number formatting.
- Clearly-labelled demo fallback listings when Firestore has fewer than six properties.
- Honest local-only fallback for inquiries/contact messages when Firebase is not configured — the UI explicitly says they were **not sent**.

---

## 2. Tech stack

React 18 · Vite 5 · React Router DOM 6 · Firebase JS SDK 11 (Auth + Firestore) · Lucide React · Context API · CSS3 · localStorage.

No TypeScript. No fake backend. No hardcoded credentials.

---

## 3. Quick start

```powershell
npm install
cp .env.example .env.local
# edit .env.local with your Firebase web app values
npm run dev
```

Open `http://localhost:5173`.

Production build:

```powershell
npm run build
npm run preview
```

---

## 4. Adding your Firebase configuration

1. In the [Firebase Console](https://console.firebase.google.com/), open your existing project **`sakany-16384`**.
2. Go to **Project settings → Your apps → Web app → SDK setup and configuration**.
3. Copy the values into `.env.local` in the project root:

```dotenv
VITE_FIREBASE_API_KEY=your-web-api-key
VITE_FIREBASE_AUTH_DOMAIN=sakany-16384.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=sakany-16384
VITE_FIREBASE_STORAGE_BUCKET=your-bucket.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

4. Restart the dev server after changing `.env.local` (Vite only reads env at startup).
5. Confirm the orange **Demo mode** banner disappears — that banner means at least one value is still missing.

`src/firebase/firebase.js` is the only place that reads these variables. Values are read via `import.meta.env`. No value is invented or committed to source control (`.env.local` is git-ignored).

Make sure **Authentication → Sign-in method → Email/Password** is enabled and that your Firestore database exists. Then apply the rules in [FIRESTORE_RULES.md](./FIRESTORE_RULES.md) after reviewing your current rules.

---

## 5. Project structure

```text
src/
├── firebase/firebase.js          # Centralized SDK init + missing-config detection
├── contexts/                     # Auth, Language, Favorites (Context API)
├── services/                     # Firestore operations (properties, users, favorites, inquiries)
├── hooks/                        # useProperties, useInquiries
├── data/                         # translations.js, demoProperties.js (labelled demo data)
├── utils/                        # formatting, catalog labels, safe localStorage
├── components/
│   ├── layout/                   # Navbar, Footer, PublicLayout, AccountLayout
│   ├── auth/                     # ProtectedRoute, AuthLayout
│   ├── common/                   # Spinner, Alert, EmptyState, Logo, DemoNotice, …
│   ├── property/                 # PropertyCard, Grid, Filters, Gallery, Image, FavoriteButton
│   └── home/                     # SearchBar
├── pages/                        # All public pages + pages/account/*
└── styles/                       # variables, base, layout, components, pages, responsive
```

---

## 6. Routes

| Route | Description | Protected |
|---|---|---|
| `/` | Home | No |
| `/explore` | Property discovery + filters | No |
| `/properties/:id` | Property details + inquiry | No (inquiry requires login when Firebase is on) |
| `/favorites` | Saved homes | No (guest favorites stay on device) |
| `/about` | About SAKANY | No |
| `/contact` | Contact form | No |
| `/login`, `/register` | Authentication | No |
| `/account` | Dashboard (index route) | Yes |
| `/account/profile` | Profile | Yes |
| `/account/requests` | My inquiries | Yes |
| `/account/favorites` | My favorites | Yes |
| `/account/settings` | Language + logout | Yes |

---

## 7. Demo mode and data honesty

If any Firebase environment variable is missing, the app still runs:

- The orange banner lists the exact missing variables.
- Property listings come from `src/data/demoProperties.js` and every card shows a **Demo listing** badge.
- Authentication pages explain that no account can be created.
- Inquiries and contact messages are written to localStorage and the success message says explicitly that the message was **not sent**.

When Firebase is configured and Firestore contains six or more real properties, only real listings are shown. If there are fewer, real listings are displayed first and the remaining cards are labelled demo listings.

---

## 8. Testing performed

The following were verified in a real browser against the Vite dev server:

- Production build succeeds with no build errors.
- All public and account routes load without console errors.
- `/account` correctly blocks unauthenticated access.
- Property search, filtering and empty-results state work.
- Adding/removing a favorite persists to localStorage and appears on `/favorites` with the nav badge updated.
- Inquiry form validation and local-only submission feedback work.
- Language switch changes `html[dir]`, translations, typography and number formatting, and persists after reload.
- No horizontal overflow at the tested viewport widths.

**Not yet executable here:** real registration, real login, live Firestore reads/writes and rule enforcement. Those require the Firebase web configuration values from your project, which were intentionally not invented. Once you add them to `.env.local`, run the checklist in section 9.

---

## 9. Manual checklist after adding your config

1. Register a new account → Firebase Auth user appears in Console → Authentication → Users.
2. Check `users/{uid}` was created with `fullName`, `email`, `createdAt` and no password field.
3. Log out and log back in; reload the page and confirm the session persists.
4. Visit `/account` directly while logged out → redirected to `/login`.
5. Open `/explore` → your real `properties` documents render (plus labelled demo cards if fewer than six).
6. Add a favorite → document appears under `favorites/{uid}/items/{propertyId}`.
7. Send an inquiry from a property → document appears in `inquiries` with your `userId` and `status: "new"`.
8. Try writing to another user's favorite path in the Rules Playground → denied.
9. Switch between English and Arabic on every page.
10. Resize to tablet and mobile widths; check the mobile menu and grids.

---

## 10. Deploying to Vercel

1. Push the project to a Git repository and import it in Vercel.
2. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. Add the six `VITE_FIREBASE_*` variables under **Project Settings → Environment Variables** (Production/Preview). Never add them to client-side source.
4. `vercel.json` is included and rewrites all routes to `/index.html` so React Router deep links work.
5. In Firebase Console → **Authentication → Settings → Authorized domains**, add your Vercel domain (and any preview domain you use).
6. Deploy, then repeat the checklist in section 9 against the live URL.

---

## 11. Developer

**Mohamed Adel Zaki** — Front-End Developer

- GitHub: https://github.com/mmmohhameddd81-prog
- LinkedIn: https://www.linkedin.com/in/mohamed-adel-153147332/
- Instagram: https://www.instagram.com/_mohamed_adel_zaki/
- Email: mohamedadelzaki20@fmail.com

All links are clickable in the site footer.
