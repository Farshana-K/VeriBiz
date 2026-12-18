import { IDecideApplicationUseCase } from "@/application/interfaces/reviewer/IDecideApplicationUseCase";
import {
  DecideApplicationInputDTO,
  DecideApplicationOutputDTO,
} from "@/application/dtos/reviewer/DecideApplicationDTO";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { IApplicationRepository } from "@/domain/repositories/IApplicationRepository";
import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationOutputMapper } from "@/application/mappers/ApplicationOutputMapper";
import { IAIReviewRepository } from "@/domain/repositories/IAIReviewRepository";
import { IDraftAccessService } from "@/application/interfaces/services/IDraftAccessService";
import { INotificationService } from "@/application/interfaces/services/INotificationService";

export class DecideApplicationUseCase implements IDecideApplicationUseCase {
  constructor(
    private _applicationRepo: IApplicationRepository,
    private _reviewRepo: IAIReviewRepository,
    private _notification: INotificationService,
  ) {}
  async execute(
    input: DecideApplicationInputDTO,
  ): Promise<DecideApplicationOutputDTO> {
    const application = await this._applicationRepo.findById(input.id);
    if (!application)
      throw new AppError(ResponseMessages.NOT_FOUND, HttpStatus.NOT_FOUND);
    const expected = application.getStatus();
    if (input.decision === ApplicationStatus.REJECTED && !input.reason.trim())
      throw new AppError(
        ResponseMessages.REASON_REQUIRED,
        HttpStatus.BAD_REQUEST,
      );
    application.transitionTo(input.decision);
    application.setDecisionReason(input.reason);
    const saved = await this._applicationRepo.updateIfStatus(
      input.id,
      expected,
      application,
    );
    if (!saved)
      throw new AppError(
        ResponseMessages.INVALID_TRANSITION,
        HttpStatus.CONFLICT,
      );
    await this._notification
      .decision(saved)
      .catch(() => console.error("Decision email failed"));
    return ApplicationOutputMapper.toDTO(
      saved,
      await this._reviewRepo.findByApplication(input.id),
    );
  }
}
