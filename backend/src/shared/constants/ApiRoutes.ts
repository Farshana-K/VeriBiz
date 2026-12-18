export const ApiRoutes = {
    BASE: '/api/v1',

    HEALTH: '/health',

    APPLICATION: {
        BASE: '/applications',
        SAVE_DRAFT: '/drafts',
        SUBMIT: '/submit',
    },

    DRAFT: {
        BASE: '/drafts',
        RESUME: '/resume/:token',
        REQUEST_RESUME_LINK: '/request-resume-link',
        VERIFY_OTP: '/verify-otp',
    },

    REVIEWER: {
        BASE: '/reviewer',
        LOGIN: '/login',
        REFRESH: '/refresh',
        LOGOUT: '/logout',
        GET_ME: '/me',
        GET_APPLICATIONS: '/applications',
        GET_APPLICATION_DETAILS: '/applications/:id',
        GET_DOCUMENT: '/applications/:id/document',
        DECISION: '/applications/:id/decision',
        RETRY_AI_REVIEW: '/applications/:id/ai-review/retry',
    },
} as const;