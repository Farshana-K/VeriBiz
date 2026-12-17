import { Router } from 'express';
import { createLoginController } from '../../factory/reviewerFactory';
export const reviewerRouter = Router();
reviewerRouter.post('/login', (req, res) => createLoginController().handle(req, res));
