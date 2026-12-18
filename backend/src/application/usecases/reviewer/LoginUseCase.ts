import { ILoginUseCase } from '@/application/interfaces/reviewer/ILoginUseCase';
import { LoginInputDTO, LoginOutputDTO } from '@/application/dtos/reviewer/LoginDTO';
import { IReviewerRepository } from '@/domain/repositories/IReviewerRepository';
import { IHashService } from '@/application/interfaces/services/IHashService';
import { ITokenService } from '@/application/interfaces/services/ITokenService';
import { AppError } from '@/shared/errors/AppError';
import { HttpStatus } from '@/shared/constants/HttpStatus';
import { ResponseMessages } from '@/shared/constants/ResponseMessages';
export class LoginUseCase implements ILoginUseCase {
    constructor(private readonly _reviewerRepo: IReviewerRepository, private readonly _hashService: IHashService, private readonly _tokenService: ITokenService) {}
    async execute(data: LoginInputDTO): Promise<LoginOutputDTO> {
        const reviewer = await this._reviewerRepo.findByEmail(data.email.toLowerCase());
        if (!reviewer || !(await this._hashService.compare(data.password, reviewer.getPasswordHash()))) throw new AppError(ResponseMessages.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
        const reviewerId = reviewer.getId();
        const refreshToken = this._tokenService.signRefresh(reviewerId);
        await this._reviewerRepo.storeRefreshToken(reviewerId, this._tokenService.hashRefresh(refreshToken));
        return { reviewerId, accessToken: this._tokenService.sign(reviewerId), refreshToken };
    }
}
