import { IListApplicationsUseCase } from "@/application/interfaces/reviewer/IListApplicationsUseCase";
import {
  ListApplicationsInputDTO,
  ListApplicationsOutputDTO,
} from "@/application/dtos/reviewer/ListApplicationsDTO";
import { IApplicationRepository } from "@/domain/repositories/IApplicationRepository";
import { ApplicationOutputMapper } from "@/application/mappers/ApplicationOutputMapper";

export class ListApplicationsUseCase implements IListApplicationsUseCase {
  constructor(private _applicationRepo: IApplicationRepository) {}
  async execute(
    input: ListApplicationsInputDTO,
  ): Promise<ListApplicationsOutputDTO> {
    const { page, limit, status } = input;
    const { applications, totalCount } = await this._applicationRepo.list(page, limit, status);
    return {
      applications: applications.map(a => ApplicationOutputMapper.toDTO(a)),
      pagination: { currentPage: page, limit, totalCount, totalPages: Math.ceil(totalCount / limit) }
    };
  }
}
