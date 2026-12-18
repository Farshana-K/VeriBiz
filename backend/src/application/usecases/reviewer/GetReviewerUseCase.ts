import { IGetReviewerUseCase } from "@/application/interfaces/reviewer/IGetReviewerUseCase";
import {
  GetReviewerInputDTO,
  GetReviewerOutputDTO,
} from "@/application/dtos/reviewer/GetReviewerDTO";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { IReviewerRepository } from "@/domain/repositories/IReviewerRepository";
export class GetReviewerUseCase implements IGetReviewerUseCase {
  constructor(private _reviewerRepo: IReviewerRepository) {}
  async execute(input: GetReviewerInputDTO): Promise<GetReviewerOutputDTO> {
    const reviewer = await this._reviewerRepo.findById(input.id);
    if (!reviewer)
      throw new AppError(
        ResponseMessages.UNAUTHORIZED,
        HttpStatus.UNAUTHORIZED,
      );
    return { reviewerId: reviewer.getId() };
  }
}
