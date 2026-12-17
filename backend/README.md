# Business Onboarding Backend — foundation

This is a starter scaffold, not a completed assessment. Includes six domain entities, persistence mappers, Mongoose models, generic CRUD repositories, shared response/error utilities, Express bootstrap, service contracts, a mock AI adapter and a representative reviewer login vertical slice. Other feature directories are intentionally empty.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env`; set MongoDB URI and a strong JWT secret (32+ characters).
3. `npm run dev`
4. GET `/api/v1/health`.

Reviewer login: POST `/api/v1/reviewer/login` with email and password. A reviewer must first be provisioned with a bcrypt password hash; no seed script is included.

## Next steps

Implement application DTOs, validation, use cases, controllers and routes; GridFS upload/download; draft recovery; Resend; real LLM adapter; atomic daily quota reservation; protected reviewer routes and decisions; tests. Add status-conditional atomic updates to prevent concurrent invalid transitions. Mock results must never count as real verification. Generic CRUD is a starting point, not a public API. Add pagination and scoped queries. For cross-site deployment configure secure cookies and CSRF protection.

JWTs are signed, not bcrypt-hashed. Bcrypt is provided for passwords and can be used for stored token verifiers; high-entropy lookup tokens are typically stored as SHA-256 hashes or selector + bcrypt verifier. No refresh-token flow is included.

Dependency installation and TypeScript compilation have not been verified in this environment.
