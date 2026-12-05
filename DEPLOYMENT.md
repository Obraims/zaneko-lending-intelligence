# Deployment Guide — Zaneko Lending Intelligence

## 1. Live Production URLs
- **Frontend (Vercel):** `https://zaneko-lending-intelligence.vercel.app`
- **GitHub Repository:** `https://github.com/Obraims/zaneko-lending-intelligence`

---

## 2. Frontend Deployment (Vercel)
1. Connected `Obraims/zaneko-lending-intelligence` (`main` branch) to Vercel.
2. Configured `vercel.json`:
   - **Build Command:** `npm run build`
   - **Output Directory:** `public` (matching `vite.config.ts` `build.outDir`)
   - **SPA Rewrites:** All routes rewrite to `/index.html` for client-side routing.
3. Added environment variables from `.env.example` in Vercel Project Settings.

### Issues Resolved During Deployment
1. **Vercel `unused_function` Error:**
   - *Cause:* `vercel.json` originally referenced `"functions": { "server.ts": ... }` at the repo root, which Vercel rejected because serverless functions must reside under `api/`.
   - *Fix:* Removed the invalid `functions` block and added `outputDirectory` + SPA `rewrites`.
2. **Vercel `404: NOT_FOUND` After First Deploy:**
   - *Cause:* `vercel.json` pointed to `dist`, whereas `vite.config.ts` outputs the Vite bundle to `public`.
   - *Fix:* Updated `vercel.json` `outputDirectory` to `"public"`.
3. **ESM Import Extensions After JS Conversion:**
   - *Cause:* `index.html` and several `.js`/`.jsx` files still referenced `.ts`/`.tsx` extensions.
   - *Fix:* Updated `index.html` to `/src/main.jsx` and normalized relative imports to `.js`/`.jsx`.

---

## 3. Backend & Database Setup (Local / Production)
1. **Local Development:**
   ```bash
   npm install
   npm run dev
   ```
2. **Production Build & Start:**
   ```bash
   npm run build
   npm start
   ```
3. **Firebase / Firestore:**
   - Security rules are defined in `firestore.rules`.
   - Authorized domains in Firebase Console include `localhost` and `*.vercel.app`.
