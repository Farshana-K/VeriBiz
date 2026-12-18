import {
  ResumeDraftInputDTO,
  ResumeDraftOutputDTO,
} from "@/application/dtos/draft/ResumeDraftDTO";
export interface IResumeDraftUseCase {
  execute(input: ResumeDraftInputDTO): Promise<ResumeDraftOutputDTO>;
}
