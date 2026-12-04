# Zaneko System Design

## Purpose and scope

Zaneko is a capstone prototype of a SACCO loan application and review workflow. It models member submission, deterministic policy checks, credit-officer recommendation, committee decision, and an application history. It is not connected to a named SACCO and makes no claims about real loan-processing times or measured outcomes.

Products, rates, and policy thresholds in this repository are illustrative. A positive calculation means only that the supplied values pass the configured checks; it is not a lending approval. The application does not disburse loans.

## Runtime architecture

```text
Browser (React / Vite)
  ├─ Firebase Authentication: email/password and Google sign-in
  └─ /api requests with Firebase ID token
       └─ Express API
            ├─ Firebase Admin: token verification and custom claims
            ├─ Deterministic underwriting domain module
            ├─ Firestore Admin SDK
            └─ Optional Gemini explanation
```

- `src/main.jsx` loads `src/DemoPreviewApp.jsx` when the Firebase browser API key is absent; otherwise it loads `src/App.jsx`.
- `src/components/PublicLanding.jsx` describes the review workflow and opens sign-in. The authenticated application uses `src/components/WorkflowDesk.jsx` inside the shared `src/components/DeskLayout.jsx` shell.
- `src/server/app.js` configures Express routes, CORS, the health check, and serves the built frontend.
- `server.js` is the Express entry point for Vercel; `scripts/dev-server.js` runs Express with Vite middleware locally.

## Public demo

The landing page's **Open the live demo** action renders `src/components/DemoWorkspace.jsx`, which mounts the same `WorkflowDesk` component the signed-in application uses. Data comes from `src/domain/demoSession.js`, an in-memory stand-in that accepts the same request paths and bodies as the Express routes (`/session`, `/loan-products`, `/applications`, `.../history`, `.../assess`, `.../recommendation`, `.../additional-information`, `.../decision`).

`DEMO_ROLES` defines three synthetic people — member, credit officer, loan committee — and the demo switches the acting identity between them. The store applies the same rules as the server: role guards, status transitions, member-scoped listings, the maker-checker prohibition on deciding your own recommendation, and a history entry per action. It writes nothing to Firestore, performs no Firestore or Gemini call, and creates no account. All figures come from the same deterministic engine used in production paths.

## Workflow and authorization

1. A member submits an application. The browser's indicative pre-check and the server assessment use `src/domain/underwriting.js`.
2. An authorised credit officer records an assessment. Rules calculate the savings-based maximum, repayment estimate, debt-service ratio, affordability check, and guarantor coverage check.
3. The officer recommends the application or requests more information. A member can respond to an information request.
4. A committee member records a reasoned approval or rejection. The server checks that the latest recommendation was made by a different user.
5. Status changes and assessments are written with corresponding history entries.

Firebase ID tokens are verified by the Express API. Roles and SACCO identifiers come from Firebase custom claims, not client-supplied role fields. The API checks roles and SACCO ownership; member list and detail access is restricted to their own applications. The read-only `DEMO_VIEWER` is intended for a separately configured synthetic tenant.

The current role set is `MEMBER`, `CREDIT_OFFICER`, `LOAN_COMMITTEE`, `SACCO_ADMIN`, and `DEMO_VIEWER`. An administrator can perform officer and committee actions, but cannot decide an application that they recommended. Staff accounts are provisioned separately from member self-registration.

Email/password registration is additionally gated by `src/utils/passwordSecurity.js`: a password needs at least 10 characters, an uppercase letter, a lowercase letter, a digit, and a special character. `src/components/PasswordRules.jsx` renders the live checklist in `src/components/Login.jsx`, and submission is rejected client-side until the policy is met.

## Underwriting and AI boundary

`src/domain/products.js` defines two illustrative products and hard-coded policy values. `src/domain/underwriting.js` is deterministic and shared by the client and server. It validates inputs and calculates:

- maximum loan from savings and the configured multiplier
- monthly installment from the principal, annual rate, and term
- remaining income and debt-service ratio
- affordability against the configured retained-income floor
- guarantor coverage and shortfall
- missing information, failed checks, and a human-review recommendation

The engine does not model delinquency history and does not decide or disburse loans. There is no policy-editing API or admin policy editor. In the main workflow, Gemini is optional and only explains supplied assessment results; the deterministic output remains authoritative. Separate legacy chat, underwriting-memo, and demo-request endpoints can also use Gemini. If Gemini is unavailable, the workflow explanation endpoint returns deterministic text.

## Persistence

The Firebase Admin SDK stores workflow records in Firestore:

```text
loan_applications/{applicationId}
  status_history/{historyId}
  assessments/{assessmentId}
```

Application documents contain the current status, latest assessment, and recommender UID used for the atomic maker-checker guard. History documents record actors, status transitions, notes, and timestamps. Assessment documents retain deterministic assessment results. Firestore client access is denied by `firestore.rules`; the browser communicates with the API rather than querying Firestore directly.

The API uses a real Firestore database when valid Firebase Admin credentials and project/database configuration are supplied. Automated tests inject an in-memory workflow store; they do not prove a live Firebase deployment is configured.

## API and deployment

The workflow API is mounted under `/api` by `src/server/app.js`. Core routes cover a health check, products, session identity, application submission/list/detail/history, assessment, explanation, recommendation, information response, and committee decision. Additional legacy routes provide optional chat, a separate underwriting service, gateway-status reporting, and an SMTP demo request available at both `/book-call` and `/demo-request`. See the API table in [README.md](./README.md) for methods and access roles.

CORS is opt-in: `src/server/app.js` reflects only origins listed in `ALLOWED_ORIGINS`, sends no wildcard, and answers preflight `OPTIONS` requests. Same-origin browser traffic sends no `Origin` header and is unaffected.

Vercel settings are in `vercel.json` (the Express entry point is `server.js`); CI is in `.github/workflows/ci.yml`. The CI workflow runs the test suite and production build. Local commands and required environment variables are documented in [README.md](./README.md) and `.env.example`.

## Current limitations

- Loan products and policies are source-defined examples; there is no policy configuration UI.
- No delinquency data, KYC/member profile model, external credit bureau, payment integration, loan disbursement, or production SACCO integration is implemented.
- The public demo is a client-side simulation: it proves the interaction model, not server persistence or authentication.
- Gemini output is optional explanatory text, not an underwriting input.
- The application has not established or measured faster turnaround, fairer access, or SDG outcomes.
- Firebase configuration and credentials must be supplied for live persistence; a successful local test run alone does not establish a deployed database connection.
