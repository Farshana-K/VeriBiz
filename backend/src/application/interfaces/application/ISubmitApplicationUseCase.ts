import { SubmitApplicationInputDTO, SubmitApplicationOutputDTO } from '@/application/dtos/application/SubmitApplicationDTO';
export interface ISubmitApplicationUseCase { execute(input: SubmitApplicationInputDTO): Promise<SubmitApplicationOutputDTO>; }
