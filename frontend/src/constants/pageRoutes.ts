export const PAGE_ROUTES = {
  HOME: '/', APPLY: '/apply', RESUME: '/resume/:token', RECOVER: '/recover',
  LOGIN: '/reviewer/login', REVIEWER: '/reviewer', DETAIL: '/reviewer/applications/:id',
  applicationDetail: (id: string) => `/reviewer/applications/${encodeURIComponent(id)}`,
  NOT_FOUND: '*',
} as const;
