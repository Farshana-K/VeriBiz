import { IGetApplicationUseCase } from "@/application/interfaces/reviewer/IGetApplicationUseCase";
import {
  GetApplicationInputDTO,
  GetApplicationOutputDTO,
} from "@/application/dtos/reviewer/GetApplicationDTO";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { IApplicationRepository } from "@/domain/repositories/IApplicationRepository";
import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationOutputMapper } from "@/application/mappers/ApplicationOutputMapper";
import { IAIReviewRepository } from "@/domain/repositories/IAIReviewRepository";

export class GetApplicationUseCase implements IGetApplicationUseCase {
  constructor(
    private _applicationRepo: IApplicationRepository,
    private _reviewRepo: IAIReviewRepository,
  ) {}
  async execute(
    input: GetApplicationInputDTO,
  ): Promise<GetApplicationOutputDTO> {
    const application = await this._applicationRepo.findById(input.id);
    if (!application || application.getStatus() === ApplicationStatus.DRAFT)
      throw new AppError(ResponseMessages.NOT_FOUND, HttpStatus.NOT_FOUND);
    return ApplicationOutputMapper.toDTO(
      application,
      await this._reviewRepo.findByApplication(input.id),
    );
  }
}
