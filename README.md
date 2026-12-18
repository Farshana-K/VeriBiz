# VeriBiz — AI-Assisted Business Onboarding Portal

VeriBiz is a business onboarding and Know Your Business (KYB) demonstration that compares submitted business information against registration documents using AI and leaves final decisions to a human reviewer.

## Live demo

- Frontend: TODO — add deployed frontend URL
- Backend: TODO — add deployed backend URL
- Reviewer login: `/reviewer/login`
- Demo email: TODO — add dedicated demo account email
- Demo password: TODO — add dedicated demo account password

The hosted demo is intended to remain available for at least seven days after submission.

Use fictional business information and sample documents only. The demo account must not be reused for production or personal accounts.

## Features

- Business application form with validation, PDF/JPEG/PNG upload (up to 10 MB), and review before submission.
- Draft saving and token-based recovery with email/OTP support.
- Automatic AI-assisted document comparison with structured findings and a labelled mock fallback.
- Reviewer authentication with HTTP-only JWT cookies and refresh token rotation.
- Reviewer dashboard with status filtering and server-side pagination.
- Document inspection, download, AI review retry, and human approval/rejection.
- Submission and decision email notifications through Resend.

## Technology stack

React, TypeScript, Vite, Tailwind CSS, Redux Toolkit, Axios, React Router, Zod, Node.js, Express, MongoDB, Mongoose, GridFS, OpenAI Responses API, Resend, JWT and bcrypt.

## Architecture

The backend follows Clean Architecture:

- **Domain:** entities, lifecycle rules and repository contracts.
- **Application:** use cases, DTOs and service interfaces.
- **Infrastructure:** MongoDB repositories, GridFS storage, AI, email and authentication adapters.
- **Presentation:** Express routes, controllers, validation and middleware.

Dependencies point toward the inner layers. External services are accessed through interfaces, allowing core logic to be tested independently.

The frontend separates pages and reusable components from Redux thunks, API services, types, validation schemas and route constants.

```text
React UI -> Redux thunks -> API services -> Express controllers
    -> Application use cases -> Domain entities / repository interfaces
    -> MongoDB / GridFS / OpenAI / Resend adapters
```

## Application lifecycle

Draft -> Submitted -> AI Reviewed -> Approved or Rejected.

AI results are advisory. When AI cannot verify a document, the reviewer can inspect it manually and make a final decision from the submitted state. Final decisions cannot be changed through the normal workflow.

## Local setup

Prerequisites: Node.js 22, npm, MongoDB (local or Atlas), and optional service credentials for email and real AI review.

Clone the repository and open its root directory.

### Backend

```bash
cd backend
npm ci
```

Copy `.env.example` to `.env` and configure:

| Variable | Purpose |
| --- | --- |
| PORT | Local server port, default 4000 |
| NODE_ENV | development locally; production when hosted |
| MONGODB_URI | MongoDB connection string |
| FRONTEND_URL | Allowed frontend origin, e.g. http://localhost:5173 |
| JWT_ACCESS_SECRET | Random access-token signing secret |
| JWT_REFRESH_SECRET | Different random refresh-token signing secret |
| REVIEWER_EMAIL | Dedicated reviewer account email |
| REVIEWER_PASSWORD | Dedicated reviewer account password |
| RESEND_API_KEY | Resend API key |
| EMAIL_FROM | Authorized Resend sender |
| OPENAI_API_KEY | OpenAI API key |
| OPENAI_MODEL | Model, e.g. gpt-4.1-mini |
| AI_MODE | auto for real AI with fallback |
| AI_DAILY_LIMIT | Daily real AI attempt limit, e.g. 2 |

Generate two separate JWT secrets using `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` twice.

The reviewer is seeded at backend startup if the configured account does not exist. Changing the seed password does not automatically update an existing account.

```bash
npm run dev
```

### Frontend

In another terminal, from the repository root:

```bash
cd frontend
npm ci
```

Copy `.env.example` to `.env` and set:

```env
VITE_API_URL=http://localhost:4000/api/v1
```

```bash
npm run dev
```

Open http://localhost:5173.

### Tests and builds

Backend:

```bash
npm run typecheck
npm test
npm run build
```

Frontend:

```bash
npm run build
```

Backend automated tests cover lifecycle rules, AI quota fallback with mocked dependencies, multipart validation and refresh-token rotation/replay protection. External AI calls are not required for these tests. Run these commands on the final checkout; live MongoDB, email delivery, real AI and hosted browser flows must be verified separately.

## API endpoints

Base URL: `/api/v1`. JSON responses use the `{ success, message, data }` envelope. Document downloads return binary content.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/applications/drafts` | Save or update a draft (multipart) |
| POST | `/applications/submit` | Submit an application (multipart) |
| GET | `/drafts/resume/:token` | Resume a saved draft |
| POST | `/drafts/request-resume-link` | Request recovery OTP |
| POST | `/drafts/verify-otp` | Verify OTP and request resume links |
| POST | `/reviewer/login` | Reviewer authentication |
| GET | `/reviewer/me` | Current reviewer session |
| POST | `/reviewer/refresh` | Rotate authentication tokens |
| POST | `/reviewer/logout` | Revoke refresh session and clear cookies |
| GET | `/reviewer/applications` | List applications with status, page and limit filters |
| GET | `/reviewer/applications/:id` | Application details and AI findings |
| GET | `/reviewer/applications/:id/document` | Retrieve registration document |
| PATCH | `/reviewer/applications/:id/decision` | Human approval or rejection |
| POST | `/reviewer/applications/:id/ai-review/retry` | Retry AI review |

Draft updates and submissions accept an optional `X-Draft-Token` header. Reviewer application endpoints require authentication.

## AI review and cost control

The real integration sends submitted fields and the registration document to the OpenAI Responses API. Findings are validated with Zod and missing field findings are marked unreadable. Document content is treated as untrusted input. AI cannot approve or reject applications.

With `AI_MODE=auto` and `AI_DAILY_LIMIT=2`, real AI attempts are limited using a shared daily counter. Mock fallback is explicitly labelled and is not evidence of verification. Reviewers can inspect documents manually.

The daily counter resets by UTC date and counts real attempts, including failures. Set `AI_MODE=mock` for a no-cost demonstration; the real integration remains available in the source. Mock or failed reviews remain submitted for manual review or retry. Uploaded documents and submitted fields are sent to OpenAI in real mode; use synthetic data for the demo.

## Security considerations

- Zod input validation, file size/type and signature checks, and shared error responses.
- Draft access uses random 256-bit tokens stored as SHA-256 hashes, with seven-day validity and invalidation on submission.
- Recovery OTPs are bcrypt-hashed, expire after ten minutes and have a five-attempt limit.
- Reviewer passwords are hashed; access tokens expire after 15 minutes and refresh tokens rotate with a rolling seven-day expiry.
- Refresh token hashes are stored server-side and rotation uses an atomic comparison. Logout revokes the refresh session; existing access tokens expire naturally.
- API keys, database credentials and JWT secrets belong in backend environment variables, never in Git or the frontend.

## Assumptions and trade-offs

- Businesses do not need accounts; draft recovery uses secure tokens and email verification.
- A dedicated reviewer account is seeded for the assessment rather than implementing reviewer administration.
- AI review runs on submission rather than through a durable background queue; this simplifies deployment but may increase request latency.
- MongoDB GridFS stores documents without depending on a hosted server's local filesystem.
- AI compares submitted data with the uploaded document; it does not verify authenticity against government registries.
- Email delivery depends on valid Resend credentials and sender authorization. Test senders may restrict recipients.
- A shared daily AI quota controls cost but can be exhausted by other demo users.
- Free hosting can introduce cold starts. Cross-site cookies may be restricted by some browsers.
- Local file previews are supported before submission; resumed drafts show the stored filename unless a secure document retrieval endpoint is added.
- One active refresh session per reviewer is supported; multiple tabs may race during token rotation.
- Email failures are logged without durable retries. Draft retention and orphan document cleanup are not automated.
- AI retry locks and IP throttles are process-local; a single backend instance is assumed.
- This is an assessment demo, not a production KYB compliance system.

## Deployment

Backend: Render (root `backend`, build `npm ci --include=dev && npm run build`, start `npm start`). Frontend: Vercel (root `frontend`, Vite, output `dist`). Database: MongoDB Atlas.

Configure backend environment variables in Render and `VITE_API_URL` in Vercel. Set `FRONTEND_URL` to the deployed frontend origin. Keep API keys and signing secrets server-side.

## Project structure

```text
VeriBiz/
  backend/src/
    domain/
    application/
    infrastructure/
    presentation/
    tests/
  frontend/src/
    pages/
    components/
    redux/
    services/
    schemas/
    types/
    constants/
  README.md
  AI_USAGE.md
```

## AI usage

See [AI_USAGE.md](AI_USAGE.md) for the AI-assisted development process.
