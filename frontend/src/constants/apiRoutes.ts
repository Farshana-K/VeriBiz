export const API_ROUTES = {
  AUTH: { LOGIN: '/reviewer/login', LOGOUT: '/reviewer/logout', REFRESH: '/reviewer/refresh', ME: '/reviewer/me' },
  APPLICATION: { SAVE_DRAFT: '/applications/drafts', SUBMIT: '/applications/submit' },
  DRAFT: { RESUME: (token: string) => `/drafts/resume/${encodeURIComponent(token)}`, REQUEST_RECOVERY: '/drafts/request-resume-link', VERIFY_OTP: '/drafts/verify-otp' },
  REVIEWER: {
    APPLICATIONS: '/reviewer/applications',
    DETAIL: (id: string) => `/reviewer/applications/${encodeURIComponent(id)}`,
    DOCUMENT: (id: string) => `/reviewer/applications/${encodeURIComponent(id)}/document`,
    DECISION: (id: string) => `/reviewer/applications/${encodeURIComponent(id)}/decision`,
    RETRY: (id: string) => `/reviewer/applications/${encodeURIComponent(id)}/ai-review/retry`,
  },
} as const;
