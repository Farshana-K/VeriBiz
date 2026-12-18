import { RefreshTokenInputDTO, RefreshTokenOutputDTO } from '@/application/dtos/reviewer/RefreshTokenDTO';
export interface IRefreshTokenUseCase { execute(input: RefreshTokenInputDTO): Promise<RefreshTokenOutputDTO>; }
