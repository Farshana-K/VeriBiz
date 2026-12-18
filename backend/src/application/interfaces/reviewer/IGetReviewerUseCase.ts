import {
  GetReviewerInputDTO,
  GetReviewerOutputDTO,
} from "@/application/dtos/reviewer/GetReviewerDTO";
export interface IGetReviewerUseCase {
  execute(input: GetReviewerInputDTO): Promise<GetReviewerOutputDTO>;
}
