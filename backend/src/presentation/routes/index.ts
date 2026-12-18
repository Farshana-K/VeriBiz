import { Router } from 'express';
import { ApiRoutes } from '@/shared/constants/ApiRoutes';

import applicationRoutes from './applicationRoutes';
import draftRoutes from './draftRoutes';
import reviewerRoutes from './reviewerRoutes';

import { sendSuccess } from '@/shared/responses/ApiResponse';
import { HttpStatus } from '@/shared/constants/HttpStatus';
import { ResponseMessages } from '@/shared/constants/ResponseMessages';

const router = Router();
router.get(ApiRoutes.HEALTH, (_req, res) => { sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS); });

router.use(ApiRoutes.APPLICATION.BASE, applicationRoutes);
router.use(ApiRoutes.DRAFT.BASE, draftRoutes);
router.use(ApiRoutes.REVIEWER.BASE, reviewerRoutes);

export default router;