import { IGetDocumentUseCase } from "@/application/interfaces/reviewer/IGetDocumentUseCase";
import {
  GetDocumentInputDTO,
  GetDocumentOutputDTO,
} from "@/application/dtos/reviewer/GetDocumentDTO";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { IApplicationRepository } from "@/domain/repositories/IApplicationRepository";
import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationOutputMapper } from "@/application/mappers/ApplicationOutputMapper";
import { IDocumentStorageService } from "@/application/interfaces/services/IDocumentStorageService";
export class GetDocumentUseCase implements IGetDocumentUseCase {
  constructor(
    private _applicationRepo: IApplicationRepository,
    private _storage: IDocumentStorageService,
  ) {}
  async execute(input: GetDocumentInputDTO): Promise<GetDocumentOutputDTO> {
    const application = await this._applicationRepo.findById(input.id);
    const id = application?.getDocumentId();
    if (
      !application ||
      !id ||
      application.getStatus() === ApplicationStatus.DRAFT
    )
      throw new AppError(ResponseMessages.NOT_FOUND, HttpStatus.NOT_FOUND);
    return {
      content: await this._storage.download(id),
      mimeType: await this._storage.mimeType(id),
      name: application.getDocumentName(),
    };
  }
}
