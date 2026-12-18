import { Router } from 'express';
import { ApiRoutes } from '@/shared/constants/ApiRoutes';
import { draftController } from '@/factory/applicationFactory';

import { rateLimit } from '@/presentation/middlewares/rateLimit';

const router = Router();
router.use(rateLimit(20, 600000));

router.get(
    ApiRoutes.DRAFT.RESUME,
    draftController.resume
);

router.post(
    ApiRoutes.DRAFT.REQUEST_RESUME_LINK,
    draftController.requestRecovery
);

router.post(
    ApiRoutes.DRAFT.VERIFY_OTP,
    draftController.verifyOtp
);

export default router;