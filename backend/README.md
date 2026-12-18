# VeriBiz backend — core implementation

Merge the contents of this archive into the existing backend directory. Keep your node_modules, package-lock.json and .env. No new npm packages are required relative to the previous backend archive. Add missing environment variables from .env.example to your existing .env. Set a strong reviewer password and JWT secret; the reviewer is created at startup only if the configured email does not already exist.

Run `npm run typecheck`, `npm run build`, `node --test dist/tests/core.test.js`, and `npm run dev`. Frontend API base: http://localhost:4000/api/v1. Use a verified Resend sender domain for delivery to arbitrary recipients. Set OPENAI_API_KEY (or existing AI_API_KEY) and AI_MODE=auto for real AI, or AI_MODE=mock for a no-cost demonstration. The default global daily limit is 2 real attempts, reset by UTC date. OpenAI receives the uploaded document and submitted fields; use synthetic demo documents and disclose this processing to users.

## API contracts
All JSON responses use success/message/data. Document downloads return binary content.
- POST /applications/drafts (multipart, optional X-Draft-Token)
- POST /applications/submit (multipart, optional X-Draft-Token)
- GET /drafts/resume/:token
- POST /drafts/request-resume-link {email}
- POST /drafts/verify-otp {email,otp}
- POST /reviewer/login, POST /reviewer/logout, GET /reviewer/me
- GET /reviewer/applications?status=SUBMITTED
- GET /reviewer/applications/:id
- GET /reviewer/applications/:id/document
- PATCH /reviewer/applications/:id/decision {decision,reason}
- POST /reviewer/applications/:id/ai-review/retry

## Architecture and tradeoffs
DTOs and use-case interfaces, injected repository and service interfaces, private domain entities, persistence mappers, generic base repository, factory wiring, Zod and shared responses. GridFS stores PDF/JPEG/PNG files (10 MB maximum, signature checks). Draft links are random 256-bit tokens stored as SHA-256 hashes, valid for seven days; submitting invalidates draft access. Recovery OTPs are bcrypt-hashed, valid for ten minutes, with five attempts and atomic consumption. Recovery sends links for up to 20 drafts. Draft email is immutable. Drafts are not exposed to reviewers. Draft retention cleanup and orphan file cleanup are not implemented.

Real AI uses OpenAI Responses API with PDF/image input and Zod validation of structured findings. Mock results explicitly require manual verification; mock or failed AI leaves status SUBMITTED for retry. Human decisions are conditional database updates. The daily quota is atomically reserved in MongoDB. AI processing is awaited during submission for simplicity; no durable background queue. AI retry lock and IP throttles are process-local; deploy one backend instance for the demo. Email failures are logged; no durable delivery retry. A draft token is returned to the initiating browser to support continued editing. Reviewer JWT is short-lived; logout clears the cookie, not already issued tokens. Production cross-site cookies may be blocked by browsers; use same-site hosting or a proxy if needed. No deployment performed.

## Verification
117 TypeScript source files syntax-transpiled and local alias imports checked. Two core tests passed using transpiled JavaScript, with no external AI calls. Full dependency-aware typecheck, MongoDB integration, Resend delivery, OpenAI calls, and browser end-to-end testing are not verified: npm dependencies were not available in the build environment. Run the commands above on your existing installation before submission. Existing databases with old string-array AI findings may require migration or a fresh demo database.


## Verified source update
This archive is based on the supplied backend project, preserves its dependencies and route constants, and restores multipart middleware and health routing. Copy the contents into your existing backend directory, keeping node_modules and your private .env. Run `npm run typecheck`, `npm test`, then `npm run dev`. Configure every required service in `.env.example`; Resend requires an authorized sender, and OpenAI requires API access and billing. Mock mode does not perform real verification.

Verification: TypeScript compilation and three automated tests passed. HTTP smoke checks for health, unauthorized reviewer access and invalid submission passed with bcrypt stubbed because the supplied native bcrypt binary is Windows-specific. Live MongoDB, GridFS, email, AI and authenticated login have not been tested here. For deployment on another OS install dependencies from the lockfile (`npm ci`). AI runs synchronously; email delivery retries and automatic document cleanup are not implemented.

### Reviewer refresh tokens
Set distinct JWT_ACCESS_SECRET and JWT_REFRESH_SECRET (minimum 32 characters each). JWT_SECRET remains an access-secret fallback. Access tokens expire in 15 minutes; refresh tokens rotate with a rolling seven-day expiry. POST /api/v1/reviewer/refresh reads the HTTP-only cookie and sets both cookies. Only one refresh session per reviewer is supported; a new login replaces it. Logout revokes the matching refresh token; previously issued access tokens expire naturally. Concurrent refreshes are guarded by an atomic hash comparison. SHA-256 is used for high-entropy refresh tokens, bcrypt remains for passwords. Multiple browser tabs can race and may require login again. Existing sessions need to log in again after upgrade. Live database and browser cookie tests remain necessary.
