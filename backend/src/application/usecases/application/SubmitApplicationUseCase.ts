import { ISubmitApplicationUseCase } from "@/application/interfaces/application/ISubmitApplicationUseCase";
import {
  SubmitApplicationInputDTO,
  SubmitApplicationOutputDTO,
} from "@/application/dtos/application/SubmitApplicationDTO";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { IApplicationRepository } from "@/domain/repositories/IApplicationRepository";
import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationOutputMapper } from "@/application/mappers/ApplicationOutputMapper";
import { IDraftAccessService } from "@/application/interfaces/services/IDraftAccessService";
import { INotificationService } from "@/application/interfaces/services/INotificationService";
import { IApplicationWriter } from "@/application/interfaces/services/IApplicationWriter";
import { IReviewApplicationUseCase } from "@/application/interfaces/ai/IReviewApplicationUseCase";
export class SubmitApplicationUseCase implements ISubmitApplicationUseCase {
  constructor(
    private _writer: IApplicationWriter,
    private _draftAccess: IDraftAccessService,
    private _notification: INotificationService,
    private _review: IReviewApplicationUseCase,
  ) {}
  async execute(
    input: SubmitApplicationInputDTO,
  ): Promise<SubmitApplicationOutputDTO> {
    const application = await this._writer.save(input, true);
    await this._draftAccess
      .revoke(application.getId())
      .catch(() => console.error("Token cleanup failed"));
    await this._notification
      .submitted(application)
      .catch(() => console.error("Submission email failed"));
    await this._review
      .execute({ id: application.getId() })
      .catch(() => console.error("AI review failed; manual review available"));
    return ApplicationOutputMapper.toDTO(application);
  }
}
