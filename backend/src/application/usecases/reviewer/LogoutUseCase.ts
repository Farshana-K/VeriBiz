import { ILogoutUseCase } from '@/application/interfaces/reviewer/ILogoutUseCase';
import { LogoutInputDTO } from '@/application/dtos/reviewer/LogoutDTO';
import { IReviewerRepository } from '@/domain/repositories/IReviewerRepository';
import { ITokenService } from '@/application/interfaces/services/ITokenService';
export class LogoutUseCase implements ILogoutUseCase {
    constructor(private readonly _reviewerRepo: IReviewerRepository, private readonly _tokenService: ITokenService) {}
    async execute(input: LogoutInputDTO): Promise<void> {
        if (!input.refreshToken) return;
        let id: string;
        try { id = this._tokenService.verifyRefresh(input.refreshToken); } catch { return; }
        await this._reviewerRepo.revokeRefreshToken(id, this._tokenService.hashRefresh(input.refreshToken));
    }
}
