# Deployment Guide — Zaneko Lending Intelligence

## 1. Repository and environments

- **Repository:** `https://github.com/Obraims/zaneko-lending-intelligence`
- **Live URL (Vercel):** `https://zaneko-lending-intelligence.vercel.app/`
- **Shape of the app:** one Express process (`server.js`) that serves the JSON API **and** the built React frontend (`dist/`).

## 2. What the build produces

`npm run build` performs three steps:

1. `npm run clean` removes `dist/`.
2. `vite build` writes the frontend to `dist/` (`index.html` plus hashed files in `dist/assets/`).
3. `esbuild` bundles `scripts/local-server.js` to `dist/local-server.cjs` so the same process can serve the API and the built frontend from one command.

`dist/` is generated output and is not committed. `public/` holds only static files Vite copies untouched (`favicon.ico`, `logo.png`, the PWA icons, `manifest.json`, the offline fallback `offline.html`, and the service worker `sw.js`); it must not contain a previously built `index.html` or `assets/` folder.

## 3. Local verification (checked)

```bash
npm ci
cp .env.example .env      # fill in the values you need
npm run lint              # tsc --noEmit over src/, scripts/ and vite.config.ts
npm test                  # node test runner through tsx
npm run dev               # Express + Vite middleware on http://127.0.0.1:3000
```

`npm run dev` binds to `127.0.0.1` by default so the development server is not exposed on the local network. Set `HOST` if you deliberately need a different interface. `GET /api/health` should answer with `{"status":"ok",...}`.

Production mode on the same machine:

```bash
npm run build
npm start                 # serves dist/ and the API on port 3000
```

## 4. Environment variables

Values are read from `.env` locally and from the host's environment settings in a deployment. See `.env.example` for the full list. The ones that must be set for a working deployment are:

| Variable | Required for |
| --- | --- |
| `FIREBASE_SERVICE_ACCOUNT_JSON` or `GOOGLE_APPLICATION_CREDENTIALS` | Firebase Admin token verification and Firestore access |
| `FIREBASE_PROJECT_ID`, `FIREBASE_DATABASE_ID` | The Firebase project and Firestore database |
| `VITE_FIREBASE_API_KEY` | Browser Firebase sign-in; embedded into the frontend build at build time |
| `DEMO_SACCO_ID` | SACCO assigned to newly self-registered members |

Optional: `GEMINI_API_KEY` and `GEMINI_MODEL` (explanations and the help assistant), the `DEMO_*` sandbox variables, the `SMTP_*` variables for the legacy demo-request email, and `ALLOWED_ORIGINS` for cross-origin browser clients.

`VITE_FIREBASE_API_KEY` is compiled into the bundle, so it must be present **before** `npm run build` runs. No server credential may ever be committed; service-account JSON stays in the host's environment settings.

Without `VITE_FIREBASE_API_KEY` the build still runs, and `src/main.jsx` loads `src/DemoPreviewApp.jsx` — the public page and the demo only, with the sign-in path absent.

## 5. Hosting on Vercel or a Node Host

`vercel.json` configures Vercel's Express runtime (`server.js`) alongside the Vite build output (`dist/`):

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "express",
  "buildCommand": "npm run build",
  "functions": {
    "server.js": {
      "includeFiles": "{dist/**,src/server/**/*.js,src/domain/**/*.js,firebase-applet-config.json}"
    }
  }
}
```

You can also run the same single-process app on any Node host (`npm ci && npm run build && npm start`), which serves `dist/` and `/api` from the same origin.

## 6. Backend and database

- Firestore security rules are in `firestore.rules` and deny direct browser access; all reads and writes go through the API.
- Authorised domains for Firebase Authentication must include the deployed host, the Vercel domain if you use one, and `localhost` for local sign-in.
- Staff roles are assigned with Firebase custom claims:

```bash
npm run provision:role -- <firebase-uid> CREDIT_OFFICER <sacco-id>
npm run provision:role -- <firebase-uid> LOAN_COMMITTEE <sacco-id>
```

- The optional read-only sandbox tenant is seeded with `npm run seed:demo -- ...` after provisioning its `DEMO_VIEWER` and two synthetic `MEMBER` accounts.
- The public demo on the landing page needs none of this: it is client-side only and writes nothing.

## 7. Issues Resolved During Deployment

1. **Vercel `500 FUNCTION_INVOCATION_FAILED` (`FIREBASE_PROJECT_ID must match firebase-applet-config.json`):**
   - *Cause:* `firebase-applet-config.json` still referenced an earlier project ID that did not match `FIREBASE_PROJECT_ID` in Vercel Environment Variables.
   - *Fix:* Aligned `firebase-applet-config.json` with `zaneko-lending-intelligence` and `(default)` Firestore database.
2. **Firebase Auth `auth/unauthorized-domain` & `auth/operation-not-allowed`:**
   - *Cause:* Google Sign-In was not enabled and `zaneko-lending-intelligence.vercel.app` was not listed in Firebase Console's Authorized Domains.
   - *Fix:* Enabled Google & Email/Password providers and added `zaneko-lending-intelligence.vercel.app` to Authorized Domains.
3. **New Sign-Ins Blocked by Missing Role/SACCO Assignment:**
   - *Cause:* `/api/session` returned `403` when a newly signed-in user lacked custom claims.
   - *Fix:* Updated `/api/session` in `src/server/workflowRoutes.js` to auto-provision `MEMBER` with `DEMO_SACCO_ID` when claims are absent, and updated `Login.jsx` to handle existing non-member roles cleanly.
