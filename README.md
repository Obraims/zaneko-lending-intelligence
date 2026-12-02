# Zaneko SACCO Loan Workflow

Zaneko is a capstone prototype for organising a SACCO loan application and review: a member submits an application, a credit officer records a policy assessment and recommendation, and an authorised committee member records the decision. It demonstrates a workflow; it does not claim that a real SACCO uses it or that it changes real-world processing times.

**Prototype limits:** the included loan products, rates, and policy values are illustrative; no specific real SACCO is integrated. Seeded demo records are synthetic. The software does not disburse loans. A positive policy check is not an approval; people make recommendations and committee decisions.

## What the application does

1. A signed-in member submits a loan request and sees an indicative calculation using the same deterministic rules as the server.
   First-time email and Google registrants confirm they are already a member of the configured SACCO and provide a phone number for future verification. The number is stored as unverified; phone verification is not implemented.
2. A credit officer assesses the application. The current engine checks a savings-based limit, affordability, and guarantor coverage, and calculates an estimated instalment and debt-service ratio.
3. The officer records a recommendation or requests more information from the member.
4. A committee member records an approval or rejection with a reason. The server prevents the person who made the recommendation from recording the decision.
5. Status changes and notes are recorded in the application's history.

A **My member profile** panel on the member desk shows the saved name, phone number, membership confirmation, and SACCO assignment, and lets the member correct them through the same authenticated profile route used during sign-up.

A floating **Ask Zaneko** assistant sits on every signed-in desk. Its answers come from `POST /api/chat`: the server gives Gemini the signed-in person's role and, for a member, their own application statuses, instalment, debt-service ratio and the officer's information request, together with the product limits, so the reply describes what is actually on the screen. The assistant is told it cannot approve, reject, or promise an outcome, may not invent figures, and must say when a feature (payments, statements, phone verification) is not implemented. Without `GEMINI_API_KEY` the route returns 503 and the widget shows that the assistant is unavailable rather than a fabricated answer.

In the workflow desk, optional Gemini output explains supplied assessment results in plain language; it does not change the stored figures or make the human decision. Separate legacy chat and underwriting endpoints also use Gemini when configured. Without Gemini, the assessment explanation falls back to deterministic text.

The production build registers `public/sw.js`, a service worker that caches the app shell and the files a screen has already loaded. A screen that has been opened once reopens without a network, and an offline banner says so while it happens. Data is never served from the cache: `/api/...` requests are network-only, so an offline page cannot present a stale application status or decision as current. Reading a file offline works; submitting, assessing, recommending or deciding needs a connection. There is no offline write queue. The worker is not registered in development, where a cached module graph would hide hot updates.

The public page includes an **ROI calculator** (`src/components/RoiCalculator.jsx`): it converts entered assumptions — applications per year, officer minutes per manual appraisal, loaded hourly cost and a budget line — into officer hours and cost. It is arithmetic on those assumptions, not a measured result and not a quotation. The officer desk includes a **compliance summary** (`src/components/workflow/ComplianceSummary.jsx`) counting policy checks passed, failed and missing, applications awaiting a committee, decisions recorded and open information requests across the records that role can see. It is a view of the working record, not a statutory compliance report.

The project is intended to explore responsible, accountable credit workflows relevant to five SDGs, as a design alignment and not as evidence of measured social or economic impact:

- **SDG 1 (no poverty)** — the reasons behind a policy result are shown to the applicant, so a refusal is explained rather than silent.
- **SDG 8 (decent work and economic growth)** — the repeated manual work between an application and a decision is done once, by software.
- **SDG 9 (industry, innovation and infrastructure)** — cooperatives get a durable digital record of a credit decision instead of paper forms and ledgers.
- **SDG 10 (reduced inequalities)** — the same written policy is applied to every applicant, and the rule that produced a result is visible.
- **SDG 16 (peace, justice and strong institutions)** — maker-checker separation and an append-only history make the decision path auditable.

The public page also lists the five SDGs the project is aligned to, each with the specific mechanism and the caveat that no impact has been measured.

The demo includes a **feature-phone channel**: `src/domain/ussd.js` is a session menu engine and `src/components/UssdSimulator.jsx` renders a handset in the live demo, driving it from the same synthetic records (`client.ussd()` in `demoSession.js`). Dialling `*484#` shows the member's applications with their status, the next instalment and debt-service ratio, and what the officer is waiting on. It is read-only: a USSD caller is identified by an unverified phone number, so it cannot submit or decide, and key `4` says to use the app. No mobile network is connected — a real shortcode needs a leased number and a session gateway, described in `docs/USSD.md`.

`docs/VIDEO-CLAIMS-AND-ROADMAP.md` maps each claim made in the project explainer to what the code actually does.

## Screenshots

Captured from the running application at 1440×900 — no mockups.

| Page | File |
| --- | --- |
| Public landing page | `docs/screenshots/01-public-landing.png` |
| Member desk | `docs/screenshots/02-member-desk.png` |
| Credit officer — assessment pipeline | `docs/screenshots/03-officer-pipeline.png` |
| Loan committee — decision agenda | `docs/screenshots/04-committee-agenda.png` |

![Public landing page](docs/screenshots/01-public-landing.png)

*Landing page: what the app is for, and the two ways in — sign in, or open the live demo.*

![Member desk](docs/screenshots/02-member-desk.png)

*Member desk: only the member's own applications, a four-step status timeline, and the same policy numbers the officer will see.*

![Assessment pipeline](docs/screenshots/03-officer-pipeline.png)

*Credit officer: the six assessment stages, each showing the value the policy engine computed for that application.*

![Committee agenda](docs/screenshots/04-committee-agenda.png)

*Loan committee: the decision agenda, the officer's recommendation, and the evidence behind it.*

## Roles and controls

| Role | Implemented permissions |
| --- | --- |
| `MEMBER` | Submit applications, view their own applications, and respond to information requests |
| `CREDIT_OFFICER` | View the SACCO queue, assess applications, generate explanations, recommend, or request information |
| `LOAN_COMMITTEE` | View the queue and record decisions on recommended applications |
| `SACCO_ADMIN` | Perform officer and committee actions; maker-checker prevents deciding an application they recommended |
| `DEMO_VIEWER` | Read-only access to a separately configured, verified synthetic demo tenant |

Firebase Authentication provides email/password and Google sign-in. New email/password accounts must satisfy the password policy in `src/utils/passwordSecurity.js` — at least 10 characters with an uppercase letter, a lowercase letter, a number, and a special character — and the sign-in form shows a live checklist next to a show/hide toggle. Express verifies Firebase ID tokens and reads role and SACCO assignments from Firebase custom claims. Workflow access is checked on the server; Firestore rules deny direct browser access. New self-registered accounts are assigned the configured demo SACCO as members. Staff roles must be assigned by an administrator. The public **Open the live demo** action (the same control appears on the sign-in form) runs the real workspace screens against a synthetic in-memory store, described under [Live demo](#live-demo). After sign-in, the underwriting workspace loads role-scoped applications through the authenticated API. Its requested-amount summary is not an outstanding loan balance, and portfolio-at-risk is not shown because repayment and delinquency history is not available in the current workflow schema. The separate `POST /api/demo-session` endpoint can issue a Firebase custom token only when its isolated, synthetic read-only demo tenant is configured.

## Live demo

**Open the live demo** on the public page loads the same workspaces the signed-in application uses, not a separate marketing page. `src/components/WorkflowDesk.jsx` loads the session and renders a different desk per role — `src/components/workflow/MemberWorkspace.jsx`, `OfficerWorkspace.jsx` and `CommitteeWorkspace.jsx` — so switching role changes the screen, the figures and the available actions, not just a label. The officer and committee desks replay the six assessment stages through `src/components/workflow/AgentPipeline.jsx`; each stage reports the value the deterministic policy engine computed for that application. It runs against `src/domain/demoSession.js`, an in-memory stand-in for the API routes, and three synthetic people share one application pipeline:

1. **Member** (Amina Wekesa) submits an application and sees the indicative pre-check from the real deterministic engine.
2. **Credit officer** (Peter Otieno) runs the saved assessment, recommends the application, or asks the member for information.
3. **Loan committee** (Grace Wanjiku) records the decision, and maker-checker blocks the person who recommended it from deciding.

Every action is appended to the application history and shows up on the other roles' screens, so a reviewer can submit as the member, assess and recommend as the officer, then switch to the committee and decide the same record. Nothing is written to Firestore, no Firebase account is created, no Gemini call is made, and no loan is approved or disbursed. The assessment stages are deterministic policy rules, not a language model: the only model-backed step is the optional plain-language memo, which requires `GEMINI_API_KEY` and returns the deterministic explanation otherwise. The demo store is seeded with three illustrative applications so each role has something to act on immediately; a member submission and every later step are the same domain functions and the same screens the live workflow uses.

## Stack and data

- **Frontend:** React 19, JavaScript (JSX), Vite, Tailwind CSS 4
- **API:** Express 4 on Node.js 22
- **Authentication:** Firebase Authentication (email/password and Google)
- **Persistence:** Firestore through the Firebase Admin SDK. A real Firebase connection is used when valid server credentials and project configuration are supplied; tests use an in-memory store.
- **Underwriting:** deterministic rules in `src/domain/underwriting.js`; loan products and illustrative policies are in `src/domain/products.js`
- **Optional explanation:** Google Gemini through `@google/genai`
- **Installable / offline:** a service worker in `public/sw.js` and `public/manifest.json`; shell-only caching, API requests stay network-only
- **Hosting:** one Node process serves the API and `dist/`. `vercel.json` runs the same Express entry (`server.js`) as a Vercel function next to the Vite build, so the API routes — including `POST /api/chat` — also work on a Vercel deployment, with the server variables set in that project's environment.

The Firestore schema currently consists of:

- `loan_applications/{applicationId}` — application fields, status, latest assessment, and current recommender UID
- `loan_applications/{applicationId}/status_history/{historyId}` — submitted, assessed, and status-change events
- `loan_applications/{applicationId}/assessments/{assessmentId}` — saved deterministic assessments
- `member_profiles/{uid}` — member name, phone number, SACCO assignment, membership self-confirmation, and timestamps; phone numbers remain explicitly unverified

There is no general application-managed users collection. Firebase Auth custom claims hold role and SACCO assignment; the member profile document is limited to onboarding details. Demo products and their policies are currently defined in source code; there is no policy-editing screen or policy-configuration API.

## Local development

Requirements: Node.js 22 and npm. Configure Firebase Authentication (Email/Password and Google), Firestore, and server credentials if you want to exercise persistence. Google sign-in must also be enabled in the Firebase project and its authorised domains.

```bash
npm ci
Copy-Item .env.example .env
# Fill in the required values in .env
npm run dev
```

The development server listens on port `3000` by default. Relevant environment variables are documented in `.env.example`:

| Variable | Use |
| --- | --- |
| `FIREBASE_SERVICE_ACCOUNT_JSON` or `GOOGLE_APPLICATION_CREDENTIALS` | Firebase Admin credentials for the API |
| `FIREBASE_PROJECT_ID`, `FIREBASE_DATABASE_ID` | Firebase project and Firestore database |
| `VITE_FIREBASE_API_KEY` | Browser Firebase Auth configuration; embedded into the frontend build |
| `DEMO_SACCO_ID` | SACCO assignment for self-registered members |
| `DEMO_MODE_ENABLED`, `DEMO_VIEWER_UID`, `DEMO_VIEWER_SACCO_ID` | Optional sandbox custom-token access; requires an isolated SACCO, a provisioned `DEMO_VIEWER`, and verified synthetic records |
| `ALLOWED_ORIGINS` | Optional comma-separated browser origins permitted by CORS; same-origin requests need nothing. No wildcard is ever returned |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Optional explanatory text and help assistant |

Create staff users in Firebase Authentication, then assign claims with:

```bash
npm run provision:role -- <firebase-uid> CREDIT_OFFICER <sacco-id>
npm run provision:role -- <firebase-uid> LOAN_COMMITTEE <sacco-id>
```

The supported roles are `MEMBER`, `CREDIT_OFFICER`, `LOAN_COMMITTEE`, `SACCO_ADMIN`, and `DEMO_VIEWER`. A user's token must be refreshed after a claim change. For the sandbox, create one `DEMO_VIEWER` and two separate synthetic `MEMBER` accounts, assign all three to a demo SACCO different from `DEMO_SACCO_ID`, and set `DEMO_VIEWER_UID` and `DEMO_VIEWER_SACCO_ID`. Then seed only the isolated synthetic records:

```bash
npm run provision:role -- <demo-viewer-uid> DEMO_VIEWER <demo-sacco-id>
npm run provision:role -- <synthetic-member-uid-1> MEMBER <demo-sacco-id>
npm run provision:role -- <synthetic-member-uid-2> MEMBER <demo-sacco-id>
npm run seed:demo -- <firebase-project-id> <firestore-database-id> <demo-sacco-id> <synthetic-member-uid-1> <synthetic-member-uid-2>
```

Set `DEMO_MODE_ENABLED=true` only after the seed reports success. This is a read-only demo tenant; the seeder refuses to mix synthetic records with other SACCO data.

## Checks and CI

```bash
npm run lint    # type-check of all app source, scripts and config
npm test        # Node test runner through tsx
npm run build   # Vite frontend and bundled local Express server
```

The tests cover deterministic calculations, route authorization and workflow transitions, app configuration, and synthetic demo seeding. `.github/workflows/ci.yml` runs `npm ci`, `npm test`, and `npm run build` on pushes and pull requests; it does not currently run `npm run lint`.

## API routes

All paths below are under `/api`.

| Method and path | Access | Purpose |
| --- | --- | --- |
| `GET /loan-products` | Public | Return illustrative loan products and policies |
| `POST /auth/ensure-member-role` | Firebase-authenticated | Ensure an eligible account has the `MEMBER` claim |
| `GET /session` | Firebase-authenticated, assigned role | Return the caller's uid, role, and SACCO |
| `GET /member-profile`, `POST /member-profile` | `MEMBER` | Read or save the caller's onboarding profile; identity and SACCO are derived from verified token claims |
| `POST /applications` | `MEMBER` | Submit an application |
| `GET /applications`, `GET /applications/:id`, `GET /applications/:id/history` | Assigned roles | List SACCO applications; members are restricted to their own records |
| `POST /applications/:id/assess` | `CREDIT_OFFICER`, `SACCO_ADMIN` | Run and save deterministic policy checks |
| `POST /applications/:id/explanation` | Assigned roles | Return a Gemini explanation or deterministic fallback |
| `POST /applications/:id/recommendation` | `CREDIT_OFFICER`, `SACCO_ADMIN` | Recommend to committee or request member information |
| `POST /applications/:id/additional-information` | Owning `MEMBER` | Respond to an information request |
| `POST /applications/:id/decision` | `LOAN_COMMITTEE`, `SACCO_ADMIN` | Record an approval or rejection; maker-checker is enforced |
| `POST /demo-session` | Public, disabled unless explicitly configured | Issue a custom token for the isolated synthetic demo tenant |
| `GET /health` | Public | Report that the API process is serving requests |
| `POST /chat` | Assigned roles; Gemini key required | Optional workflow help assistant |
| `POST /underwrite-agent` | `CREDIT_OFFICER`, `SACCO_ADMIN`, `DEMO_VIEWER` | Legacy deterministic underwriting endpoint with optional Gemini memo; not used by the current workflow desk |
| `GET /gateway-status` | Assigned roles | Report whether optional communication gateway credentials are configured |
| `POST /book-call`, `POST /demo-request` | Public; SMTP configuration required | Legacy demo-request email endpoint (both paths run the same handler); not used by the current landing page |

## Live deployment

## Live Application & Deployment

- **Live Application (Vercel):** `https://zaneko-lending-intelligence.vercel.app/`
- **Repository:** `https://github.com/Obraims/zaneko-lending-intelligence`

The application runs as a unified Express + React/Vite service (`server.js` serving `/api` and the built `dist/` bundle from one origin). See [DEPLOYMENT.md](./DEPLOYMENT.md) for environment variable and Firebase setup details.

Configure the Firebase and optional Gemini environment variables in your host before building. Firebase service-account credentials must remain server-side and must never be committed. Configure Firebase Authentication's authorised domains for the deployed host.

Before any real-world use, replace the illustrative products and policy values with an organisation-approved configuration, review the security and privacy model, and verify all operational requirements with the SACCO. This prototype does not provide production lending, disbursement, or turnaround-time guarantees.
