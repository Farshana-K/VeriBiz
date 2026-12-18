import {
  DecideApplicationInputDTO,
  DecideApplicationOutputDTO,
} from "@/application/dtos/reviewer/DecideApplicationDTO";
export interface IDecideApplicationUseCase {
  execute(
    input: DecideApplicationInputDTO,
  ): Promise<DecideApplicationOutputDTO>;
}
