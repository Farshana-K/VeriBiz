# VeriBiz frontend
React + TypeScript + Vite + Tailwind CSS v4 + Redux Toolkit + Axios + Zod.

## Run
Use Node 22. Install with `npm install`, copy `.env.example` to `.env`, set `VITE_API_URL`, then `npm run dev`. Build with `npm run build`.

## Integration status
The supplied backend starter implements only `/health` and `/reviewer/login`. Login matches its response envelope and reviewerId. Other endpoints below are proposed contracts, not existing backend routes. No fake success responses or mock authentication are used. Backend must enforce authorization, status transitions, validation and document access. Reviewer session check and logout require backend implementation. Use same-site frontend/backend domains or a reverse proxy for cookie authentication; cross-site deployment requires deliberate cookie/CORS/CSRF configuration. Do not put secrets in VITE variables.

## Proposed API contract
All paths relative to `/api/v1`; JSON success envelope `{success,message,data}`. IDs are `id` strings (map MongoDB `_id` in backend DTOs). Dates are ISO strings.

- POST `/reviewer/login`: `{email,password}` -> `{reviewerId}`; existing cookie login.
- GET `/reviewer/me`: `{reviewerId}`; POST `/reviewer/logout`: clear cookie.
- POST `/applications/drafts`: multipart business fields + optional `document`; optional `X-Draft-Token` for updating; returns `{applicationId,resumeToken?}`; send resume email. If token omitted on initial save, backend should return a token to allow subsequent save/submit in same session.
- POST `/applications/submit`: same multipart fields; optional `X-Draft-Token`; returns Application. Backend must retain existing document when no new file is provided and token is valid.
- GET `/drafts/resume/:token`: `{application: Application}`; include `documentName` when stored document exists.
- POST `/drafts/request-resume-link`: `{email}`; generic response; POST `/drafts/verify-otp`: `{email,otp}`; send link after verification. Six-digit OTP is a proposed choice. Multiple drafts per email need a backend selection policy or extra UI.
- GET `/reviewer/applications?status=...`: Application[]; GET `/reviewer/applications/:id`: ApplicationDetail with optional aiReview.
- GET `/reviewer/applications/:id/document`: authenticated binary download.
- PATCH `/reviewer/applications/:id/decision`: `{decision,reason}` -> ApplicationDetail.
- POST `/reviewer/applications/:id/ai-review/retry`: trigger retry; detail refresh is immediate, not polling.

See `src/types/application.ts` for field shapes. Mock AI results must be explicitly labelled; human review required. UI allows decisions from SUBMITTED for manual fallback, subject to backend transition policy. Email delivery, real AI, quotas, and file persistence are backend responsibilities. Frontend file limit (10 MB) and allowed types must match server policy. No business result page is included; final result is delivered by backend email. No automated tests included. Vercel SPA rewrite included.
