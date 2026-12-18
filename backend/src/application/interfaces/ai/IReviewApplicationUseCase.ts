import { ReviewApplicationInputDTO, ReviewApplicationOutputDTO } from '@/application/dtos/ai/ReviewApplicationDTO';
export interface IReviewApplicationUseCase { execute(input: ReviewApplicationInputDTO): Promise<ReviewApplicationOutputDTO>; }
