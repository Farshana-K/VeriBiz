import { LoginInputDTO, LoginOutputDTO } from '../../dtos/reviewer/LoginDTO';
export interface ILoginUseCase { execute(data: LoginInputDTO): Promise<LoginOutputDTO>; }
