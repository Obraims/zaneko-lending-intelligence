# Team Contributions — Zaneko Lending Intelligence

**Repository:** `https://github.com/Obraims/zaneko-lending-intelligence`  
**Project:** Role-Based SACCO Lending Workflow & Africa-First Lending Intelligence Platform

---

## 1. Stephen Baraka (`Obraims`) — Team Lead: Backend, Database Schema & Integration
- **Backend Architecture (`server.js`, `src/server/`):**
  - Built the Express application (`src/server/app.js`), role-based workflow routes (`src/server/workflowRoutes.js`), legacy service routes (`src/server/legacyServiceRoutes.js`), and demo session endpoints.
  - Enforced maker-checker governance (blocking officers from approving their own recommendations) and cross-SACCO tenant isolation.
  - Authored backend unit and integration tests (`app.test.js`, `workflowRoutes.test.js`, `legacyServiceRoutes.test.js`, `demoSeed.test.js`, `demoSessionRoute.test.js`).
- **Database Schema & Security (`firebase-blueprint.json`, `firestore.rules`, `src/server/firestoreWorkflowStore.js`):**
  - Designed the Firestore collections for loan applications, member profiles, underwriting assessments, and immutable audit trail events.
  - Authored Firestore security rules and tenant-isolation tests (`firebaseConfiguration.test.js`).
- **System Integration (`src/lib/api.js`, `src/lib/firebase.js`, `src/server/firebaseAdmin.ts`):**
  - Standardized frontend-to-backend communication via `apiRequest` with Firebase ID token verification.
  - Connected deterministic underwriting outputs (`src/domain/underwriting.js`) into the server workflow and UI dashboards.

---

## 2. Gihozo Marie (`gihomarie-cpu`) — Frontend UI/UX & Landing Experience
- **Landing & Navigation (`src/components/PublicLanding.jsx`, `src/components/Hero.jsx`, `src/components/Navigation.jsx`, `src/components/Footer.jsx`):**
  - Built the responsive landing page, navigation bar, and footer with dark-mode SaaS styling (`src/index.css`, `src/styles/theme.css`).
- **Interactive Calculators & Case Studies (`src/components/ROICalculator.jsx`, `src/components/Pricing.jsx`, `src/components/CaseStudies.jsx`, `src/components/ComparisonTable.jsx`, `src/components/BlogAndFAQ.jsx`):**
  - Implemented the ROI calculator, pricing tiers, comparison table, and FAQ/case study sections.

---

## 3. Kinyatta Alice Andai (`KinyattaAndaiStar004`) — Member, Officer & Underwriting Workspaces
- **Role-Based Workspaces (`src/components/MemberWorkspace.jsx`, `src/components/OfficerWorkspace.jsx`, `src/components/UnderwritingDashboard.jsx`):**
  - Built the Member loan application flow, Credit Officer assessment view, and Loan Committee decision interface.
- **Auth, Demo & Modals (`src/components/Login.jsx`, `src/components/DemoModal.jsx`, `src/components/SettingsModal.jsx`, `src/components/AuditTrailModal.jsx`, `src/DemoPreviewApp.jsx`):**
  - Implemented role-based login, sandbox demo preview, settings modal, and audit trail inspection modal.

---

## 4. Sylvia Achieng (`sylvix5`) — Domain Logic, AI Assistant & QA/Offline Support
- **Deterministic Underwriting & Domain Rules (`src/domain/underwriting.js`, `src/domain/products.js`, `src/domain/workflow.js`, `src/domain/workflowSummary.js`):**
  - Contributed to deterministic policy checks (DSR/affordability, savings multiplier, guarantor shortfall) and domain unit tests (`underwriting.test.js`, `workflowSummary.test.js`, `demoPreview.test.js`).
- **AI Assistant & PWA Offline Support (`src/components/AIChatBot.jsx`, `public/sw.js`, `public/offline.html`, `public/manifest.json`):**
  - Integrated the AI chatbot interface and Progressive Web App offline fallback support.
