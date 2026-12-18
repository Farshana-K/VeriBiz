import { SaveDraftUseCase } from "@/application/usecases/application/SaveDraftUseCase";
import { SubmitApplicationUseCase } from "@/application/usecases/application/SubmitApplicationUseCase";
import { ResumeDraftUseCase } from "@/application/usecases/draft/ResumeDraftUseCase";
import { RequestRecoveryUseCase } from "@/application/usecases/draft/RequestRecoveryUseCase";
import { VerifyRecoveryUseCase } from "@/application/usecases/draft/VerifyRecoveryUseCase";
import { ListApplicationsUseCase } from "@/application/usecases/reviewer/ListApplicationsUseCase";
import { GetApplicationUseCase } from "@/application/usecases/reviewer/GetApplicationUseCase";
import { DecideApplicationUseCase } from "@/application/usecases/reviewer/DecideApplicationUseCase";
import { GetDocumentUseCase } from "@/application/usecases/reviewer/GetDocumentUseCase";
import { GetReviewerUseCase } from "@/application/usecases/reviewer/GetReviewerUseCase";
import { ReviewApplicationUseCase } from "@/application/usecases/ai/ReviewApplicationUseCase";
import { ApplicationRepository } from "@/infrastructure/repositories/ApplicationRepository";
import { AIReviewRepository } from "@/infrastructure/repositories/AIReviewRepository";
import { AIUsageRepository } from "@/infrastructure/repositories/AIUsageRepository";
import { DraftResumeTokenRepository } from "@/infrastructure/repositories/DraftResumeTokenRepository";
import { EmailVerificationRepository } from "@/infrastructure/repositories/EmailVerificationRepository";
import { ReviewerRepository } from "@/infrastructure/repositories/ReviewerRepository";
import { ApplicationWriter } from "@/application/usecases/application/ApplicationWriter";
import { NotificationService } from "@/application/usecases/application/NotificationService";
import { DraftAccessService } from "@/application/usecases/draft/DraftAccessService";
import { GridFSService } from "@/infrastructure/services/storage/GridFSService";
import { ResendEmailService } from "@/infrastructure/services/email/ResendEmailService";
import { RealAIReviewService } from "@/infrastructure/services/ai/RealAIReviewService";
import { MockAIReviewService } from "@/infrastructure/services/MockAIReviewService";
import { AIUsageService } from "@/infrastructure/services/ai/AIUsageService";
import { BcryptHashService } from "@/infrastructure/services/BcryptHashService";
import { ApplicationController } from "@/presentation/controllers/application/ApplicationController";
import { DraftController } from "@/presentation/controllers/draft/DraftController";
import { ReviewerController } from "@/presentation/controllers/reviewer/ReviewerController";
const applicationRepository = new ApplicationRepository();
const reviewRepository = new AIReviewRepository();
const usageRepository = new AIUsageRepository();
const tokenRepository = new DraftResumeTokenRepository();
const otpRepository = new EmailVerificationRepository();
const reviewerRepository = new ReviewerRepository();
const storage = new GridFSService();
const notification = new NotificationService(new ResendEmailService());
const draftAccess = new DraftAccessService(
  tokenRepository,
  applicationRepository,
);
const hash = new BcryptHashService();
const writer = new ApplicationWriter(
  applicationRepository,
  draftAccess,
  storage,
);
const review = new ReviewApplicationUseCase(
  applicationRepository,
  reviewRepository,
  new RealAIReviewService(),
  new MockAIReviewService(),
  new AIUsageService(usageRepository),
  storage,
);
const saveDraft = new SaveDraftUseCase(writer, draftAccess, notification);
const submit = new SubmitApplicationUseCase(
  writer,
  draftAccess,
  notification,
  review,
);
export const applicationController = new ApplicationController(
  saveDraft,
  submit,
);
export const draftController = new DraftController(
  new ResumeDraftUseCase(draftAccess),
  new RequestRecoveryUseCase(otpRepository, hash, notification),
  new VerifyRecoveryUseCase(
    otpRepository,
    hash,
    applicationRepository,
    draftAccess,
    notification,
  ),
);
export const reviewerController = new ReviewerController(
  new ListApplicationsUseCase(applicationRepository),
  new GetApplicationUseCase(applicationRepository, reviewRepository),
  new DecideApplicationUseCase(
    applicationRepository,
    reviewRepository,
    notification,
  ),
  review,
  new GetReviewerUseCase(reviewerRepository),
  new GetDocumentUseCase(applicationRepository, storage),
);
