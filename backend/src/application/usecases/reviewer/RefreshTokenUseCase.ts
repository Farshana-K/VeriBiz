import { IRefreshTokenUseCase } from '@/application/interfaces/reviewer/IRefreshTokenUseCase';
import { RefreshTokenInputDTO, RefreshTokenOutputDTO } from '@/application/dtos/reviewer/RefreshTokenDTO';
import { IReviewerRepository } from '@/domain/repositories/IReviewerRepository';
import { ITokenService } from '@/application/interfaces/services/ITokenService';
import { AppError } from '@/shared/errors/AppError';
import { HttpStatus } from '@/shared/constants/HttpStatus';
import { ResponseMessages } from '@/shared/constants/ResponseMessages';
export class RefreshTokenUseCase implements IRefreshTokenUseCase {
    constructor(private readonly _reviewerRepo: IReviewerRepository, private readonly _tokenService: ITokenService) {}
    async execute(input: RefreshTokenInputDTO): Promise<RefreshTokenOutputDTO> {
        const invalid = () => new AppError(ResponseMessages.UNAUTHORIZED, HttpStatus.UNAUTHORIZED);
        if (!input.refreshToken) throw invalid();
        let reviewerId: string;
        try { reviewerId = this._tokenService.verifyRefresh(input.refreshToken); } catch { throw invalid(); }
        const refreshToken = this._tokenService.signRefresh(reviewerId);
        const accessToken = this._tokenService.sign(reviewerId);
        const rotated = await this._reviewerRepo.rotateRefreshToken(reviewerId, this._tokenService.hashRefresh(input.refreshToken), this._tokenService.hashRefresh(refreshToken));
        if (!rotated) throw invalid();
        return { reviewerId, accessToken, refreshToken };
    }
}
