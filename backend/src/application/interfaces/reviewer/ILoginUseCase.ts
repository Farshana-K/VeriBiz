import { LoginInputDTO, LoginOutputDTO } from '@/application/dtos/reviewer/LoginDTO';
export interface ILoginUseCase { execute(data: LoginInputDTO): Promise<LoginOutputDTO>; }
