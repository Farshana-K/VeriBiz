import { IListApplicationsUseCase } from "@/application/interfaces/reviewer/IListApplicationsUseCase";
import {
  ListApplicationsInputDTO,
  ListApplicationsOutputDTO,
} from "@/application/dtos/reviewer/ListApplicationsDTO";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { IApplicationRepository } from "@/domain/repositories/IApplicationRepository";
import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationOutputMapper } from "@/application/mappers/ApplicationOutputMapper";

export class ListApplicationsUseCase implements IListApplicationsUseCase {
  constructor(private _applicationRepo: IApplicationRepository) {}
  async execute(
    input: ListApplicationsInputDTO,
  ): Promise<ListApplicationsOutputDTO> {
    return (await this._applicationRepo.list(input.status))
      .filter((a) => a.getStatus() !== ApplicationStatus.DRAFT)
      .map((a) => ApplicationOutputMapper.toDTO(a));
  }
}
