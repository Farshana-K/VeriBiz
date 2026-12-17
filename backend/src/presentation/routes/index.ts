import { Router } from 'express';
import { ApiResponse } from '../../shared/responses/ApiResponse';
import { HttpStatus } from '../../shared/constants/HttpStatus';
import { ResponseMessages } from '../../shared/constants/ResponseMessages';
export const router = Router();
router.get('/health', (_req, res) => { res.status(HttpStatus.OK).json(new ApiResponse(true, ResponseMessages.SUCCESS)); });

import { reviewerRouter } from './reviewerRoutes';
router.use('/reviewer', reviewerRouter);
