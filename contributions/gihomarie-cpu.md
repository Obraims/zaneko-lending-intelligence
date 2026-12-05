# Contribution log: Gihozo Marie (@gihomarie-cpu)

*Role:* Deployment and Documentation

## What I personally did

- Created this contribution log for my work on the project.
- Reviewed the `README.md` file and improved unclear wording where necessary.
- Reviewed `SYSTEM_DESIGN.md` to understand and document the main system components.
- Reviewed `DEPLOYMENT.md` to understand the deployment requirements and configuration.
- Checked that setup instructions are clear for developers running the project locally.
- Reviewed the documented environment variables and noted which values are required for Firebase, Gemini, and deployment.
- Checked that sensitive credentials, such as Firebase service-account details, are not committed to the repository.
- Helped document the local development, testing, build, and deployment workflow.
- Verified that the documentation explains the project's prototype limitations and does not present it as a production lending system.

## Pull requests

- PRs I wrote: This pull request.
- PRs I reviewed: None yet.

## Tools and AI assistance

- VS Code: edited and reviewed project files.
- Git: created a working branch, tracked changes, committed work, and pushed the branch.
- GitHub: prepared the contribution for pull-request review.
- Node.js and npm: used to install dependencies and run project checks.
- AI assistance: used for understanding the project structure, improving documentation clarity, and checking the deployment instructions.

## What I can explain about the project

Zaneko is a prototype for managing a SACCO loan application and review workflow. A member submits a loan application, a credit officer performs an assessment and makes a recommendation, and an authorised committee member records the final decision.

The application uses React and TypeScript on the frontend, an Express API on the backend, Firebase Authentication for user sign-in, and Firestore for data storage. The project can be deployed using the configuration provided for Vercel, but Firebase credentials and other environment variables must be configured securely before deployment.

The documented loan products, rates, and policy values are illustrative. The prototype does not disburse real loans and should not be treated as a production lending system without further security, privacy, policy, and operational review.

## Deployment notes

- Node.js 22 and npm are required for local development.
- Dependencies can be installed with `npm ci`.
- The project should use a local `.env` file based on `.env.example`.
- Firebase service-account credentials must remain server-side and must never be committed.
- Firebase Authentication authorised domains must be configured for the deployed host.
- The project checks can be run with `npm run lint`, `npm test`, and `npm run build`.
- Deployment configuration is provided in `vercel.json`.
- Optional Gemini features require the appropriate Gemini environment variables.