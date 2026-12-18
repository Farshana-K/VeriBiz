import { IResumeDraftUseCase } from "@/application/interfaces/draft/IResumeDraftUseCase";
import {
  ResumeDraftInputDTO,
  ResumeDraftOutputDTO,
} from "@/application/dtos/draft/ResumeDraftDTO";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { IDraftAccessService } from "@/application/interfaces/services/IDraftAccessService";
import { INotificationService } from "@/application/interfaces/services/INotificationService";
import { IApplicationRepository } from "@/domain/repositories/IApplicationRepository";
import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationOutputMapper } from "@/application/mappers/ApplicationOutputMapper";

export class ResumeDraftUseCase implements IResumeDraftUseCase {
  constructor(private _draftAccess: IDraftAccessService) {}
  async execute(input: ResumeDraftInputDTO): Promise<ResumeDraftOutputDTO> {
    return {
      application: ApplicationOutputMapper.toDTO(
        await this._draftAccess.resolve(input.token),
      ),
    };
  }
}
