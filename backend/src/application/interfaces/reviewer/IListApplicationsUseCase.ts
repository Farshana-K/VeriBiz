import {
  ListApplicationsInputDTO,
  ListApplicationsOutputDTO,
} from "@/application/dtos/reviewer/ListApplicationsDTO";
export interface IListApplicationsUseCase {
  execute(input: ListApplicationsInputDTO): Promise<ListApplicationsOutputDTO>;
}
