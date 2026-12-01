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

In the workflow desk, optional Gemini output explains supplied assessment results in plain language; it does not change the stored figures or make the human decision. Separate legacy chat and underwriting endpoints also use Gemini when configured. Without Gemini, the assessment explanation falls back to deterministic text.

The project is intended to explore responsible, accountable credit workflows relevant to SDG 8 and SDG 16. This is a design alignment, not evidence of measured social or economic impact.

## Roles and controls

| Role | Implemented permissions |
| --- | --- |
| `MEMBER` | Submit applications, view their own applications, and respond to information requests |
| `CREDIT_OFFICER` | View the SACCO queue, assess applications, generate explanations, recommend, or request information |
| `LOAN_COMMITTEE` | View the queue and record decisions on recommended applications |
| `SACCO_ADMIN` | Perform officer and committee actions; maker-checker prevents deciding an application they recommended |
| `DEMO_VIEWER` | Read-only access to a separately configured, verified synthetic demo tenant |

Firebase Authentication provides email/password and Google sign-in. Express verifies Firebase ID tokens and reads role and SACCO assignments from Firebase custom claims. Workflow access is checked on the server; Firestore rules deny direct browser access. New self-registered accounts are assigned the configured demo SACCO as members. Staff roles must be assigned by an administrator. The public **Demo Sandbox** action (and **Bypass Sandbox Sign In** on the sign-in form) presents the historical platform overview in the current site's styling, with motion effects and decorative icons removed. Its customer examples, performance metrics, pricing, certifications, integrations, and delivery claims are illustrative and unverified; no real member or loan records are used. After sign-in, the underwriting workspace loads role-scoped applications through the authenticated API. Its requested-amount summary is not an outstanding loan balance, and portfolio-at-risk is not shown because repayment and delinquency history is not available in the current workflow schema. The separate `POST /api/demo-session` endpoint can issue a Firebase custom token only when its isolated, synthetic read-only demo tenant is configured.

## Stack and data

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4
- **API:** Express 4 on Node.js 22
- **Authentication:** Firebase Authentication (email/password and Google)
- **Persistence:** Firestore through the Firebase Admin SDK. A real Firebase connection is used when valid server credentials and project configuration are supplied; tests use an in-memory store.
- **Underwriting:** deterministic TypeScript in `src/domain/underwriting.ts`; loan products and illustrative policies are in `src/domain/products.ts`
- **Optional explanation:** Google Gemini through `@google/genai`
- **Hosting:** Vercel configuration is in `vercel.json`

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
npm run lint    # TypeScript type-check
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
| `POST /chat` | Assigned roles; Gemini key required | Optional workflow help assistant |
| `POST /underwrite-agent` | `CREDIT_OFFICER`, `SACCO_ADMIN`, `DEMO_VIEWER` | Legacy deterministic underwriting endpoint with optional Gemini memo; not used by the current workflow desk |
| `GET /gateway-status` | Assigned roles | Report whether optional communication gateway credentials are configured |
| `POST /book-call` | Public; SMTP configuration required | Legacy demo-request email endpoint; not used by the current landing page |

## Deployment

`vercel.json` configures the Express deployment and includes the built frontend, API, and domain modules. Configure the Firebase and optional Gemini environment variables in the hosting provider before building. Firebase service-account credentials must remain server-side and must never be committed. Configure Firebase Authentication's authorised domains for the deployed host.

Before any real-world use, replace the illustrative products and policy values with an organisation-approved configuration, review the security and privacy model, and verify all operational requirements with the SACCO. This prototype does not provide production lending, disbursement, or turnaround-time guarantees.
