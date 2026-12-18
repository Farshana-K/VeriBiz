import { LogoutInputDTO, LogoutOutputDTO } from '@/application/dtos/reviewer/LogoutDTO';
export interface ILogoutUseCase { execute(input: LogoutInputDTO): Promise<LogoutOutputDTO>; }
