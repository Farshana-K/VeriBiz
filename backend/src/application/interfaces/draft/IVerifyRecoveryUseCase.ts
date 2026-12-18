import {
  VerifyRecoveryInputDTO,
  VerifyRecoveryOutputDTO,
} from "@/application/dtos/draft/VerifyRecoveryDTO";
export interface IVerifyRecoveryUseCase {
  execute(input: VerifyRecoveryInputDTO): Promise<VerifyRecoveryOutputDTO>;
}
