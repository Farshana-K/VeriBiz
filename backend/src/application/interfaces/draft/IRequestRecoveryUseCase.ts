import {
  RequestRecoveryInputDTO,
  RequestRecoveryOutputDTO,
} from "@/application/dtos/draft/RequestRecoveryDTO";
export interface IRequestRecoveryUseCase {
  execute(input: RequestRecoveryInputDTO): Promise<RequestRecoveryOutputDTO>;
}
