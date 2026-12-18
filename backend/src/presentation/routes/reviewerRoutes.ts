import { Router } from 'express';
import { loginController, tokenService } from '@/factory/reviewerFactory';
import { reviewerController } from '@/factory/applicationFactory';
import { authReviewerHandler } from '@/presentation/middlewares/authReviewerHandler';
import { rateLimit } from '@/presentation/middlewares/rateLimit';
import { ApiRoutes } from '@/shared/constants/ApiRoutes';

const reviewerRouter = Router();

reviewerRouter.post(
    ApiRoutes.REVIEWER.LOGIN,
    rateLimit(10, 600000),
    loginController.handle
);

reviewerRouter.post(
    ApiRoutes.REVIEWER.LOGOUT,
    loginController.logout
);

reviewerRouter.post(ApiRoutes.REVIEWER.REFRESH, rateLimit(60, 600000), loginController.refresh);

reviewerRouter.use(authReviewerHandler(tokenService));

reviewerRouter.get(
    ApiRoutes.REVIEWER.GET_ME,
    reviewerController.me
);

reviewerRouter.get(
    ApiRoutes.REVIEWER.GET_APPLICATIONS,
    reviewerController.list
);

reviewerRouter.get(
    ApiRoutes.REVIEWER.GET_APPLICATION_DETAILS,
    reviewerController.detail
);

reviewerRouter.get(
    ApiRoutes.REVIEWER.GET_DOCUMENT,
    reviewerController.document
);

reviewerRouter.patch(
    ApiRoutes.REVIEWER.DECISION,
    reviewerController.decide
);

reviewerRouter.post(
    ApiRoutes.REVIEWER.RETRY_AI_REVIEW,
    reviewerController.retry
);

export default reviewerRouter;