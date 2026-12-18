import {
  GetApplicationInputDTO,
  GetApplicationOutputDTO,
} from "@/application/dtos/reviewer/GetApplicationDTO";
export interface IGetApplicationUseCase {
  execute(input: GetApplicationInputDTO): Promise<GetApplicationOutputDTO>;
}
