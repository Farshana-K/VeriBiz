import { IReviewApplicationUseCase } from "@/application/interfaces/ai/IReviewApplicationUseCase";
import {
  ReviewApplicationInputDTO,
  ReviewApplicationOutputDTO,
} from "@/application/dtos/ai/ReviewApplicationDTO";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { IApplicationRepository } from "@/domain/repositories/IApplicationRepository";
import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationOutputMapper } from "@/application/mappers/ApplicationOutputMapper";
import { IAIReviewRepository } from "@/domain/repositories/IAIReviewRepository";
import { IAIReviewService } from "@/application/interfaces/services/IAIReviewService";
import { IAIUsageService } from "@/application/interfaces/services/IAIUsageService";
import { IDocumentStorageService } from "@/application/interfaces/services/IDocumentStorageService";
import { AIReview } from "@/domain/entities/AIReview";
import { AIReviewMode } from "@/domain/enums/AIReviewMode";
export class ReviewApplicationUseCase implements IReviewApplicationUseCase {
  private _running = new Set<string>();
  constructor(
    private _applicationRepo: IApplicationRepository,
    private _reviewRepo: IAIReviewRepository,
    private _real: IAIReviewService,
    private _mock: IAIReviewService,
    private _usage: IAIUsageService,
    private _storage: IDocumentStorageService,
  ) {}
  async execute(
    input: ReviewApplicationInputDTO,
  ): Promise<ReviewApplicationOutputDTO> {
    if (this._running.has(input.id))
      throw new AppError(
        ResponseMessages.INVALID_TRANSITION,
        HttpStatus.CONFLICT,
      );
    this._running.add(input.id);
    try {
      const application = await this._applicationRepo.findById(input.id);
      if (
        !application ||
        application.getStatus() !== ApplicationStatus.SUBMITTED
      )
        throw new AppError(
          ResponseMessages.INVALID_TRANSITION,
          HttpStatus.CONFLICT,
        );
      const documentId = application.getDocumentId()!;
      const dto = ApplicationOutputMapper.toDTO(application);
      const request = {
        applicationId: input.id,
        fields: {
          businessName: dto.businessName,
          registrationNumber: dto.registrationNumber,
          registrationExpiryDate: dto.registrationExpiryDate,
          ownerName: dto.ownerName,
          contactEmail: dto.contactEmail,
        },
        document: await this._storage.download(documentId),
        mimeType: await this._storage.mimeType(documentId),
      };
      let result: ReviewApplicationOutputDTO;
      try {
        result =
          process.env.AI_MODE !== "mock" && (await this._usage.reserveUsage())
            ? await this._real.review(request)
            : await this._mock.review(request);
      } catch {
        result = {
          ...(await this._mock.review(request)),
          summary:
            "Real AI unavailable or invalid response. Manual verification required.",
        };
      }
      const current = await this._applicationRepo.findById(input.id);
      if (current?.getStatus() !== ApplicationStatus.SUBMITTED)
        throw new AppError(
          ResponseMessages.INVALID_TRANSITION,
          HttpStatus.CONFLICT,
        );
      await this._reviewRepo.save(
        new AIReview(
          "",
          input.id,
          result.mode,
          result.summary,
          result.findings,
          false,
        ),
      );
      if (result.mode === AIReviewMode.REAL) {
        application.transitionTo(ApplicationStatus.AI_REVIEWED);
        await this._applicationRepo.updateIfStatus(
          input.id,
          ApplicationStatus.SUBMITTED,
          application,
        );
      }
      return result;
    } finally {
      this._running.delete(input.id);
    }
  }
}
