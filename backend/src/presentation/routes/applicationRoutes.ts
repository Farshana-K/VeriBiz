import { Router } from 'express';
import { ApiRoutes } from '@/shared/constants/ApiRoutes';
import { applicationController } from '@/factory/applicationFactory';

import { uploadDocument } from '@/presentation/middlewares/uploadDocument';
import { rateLimit } from '@/presentation/middlewares/rateLimit';

const router = Router();
router.use(rateLimit(30, 600000));

router.post(
    ApiRoutes.APPLICATION.SAVE_DRAFT,
    uploadDocument,
    applicationController.saveDraft
);

router.post(
    ApiRoutes.APPLICATION.SUBMIT,
    uploadDocument,
    applicationController.submit
);

export default router;