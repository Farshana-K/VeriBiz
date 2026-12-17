import { ILoginUseCase } from '../../interfaces/reviewer/ILoginUseCase';
import { LoginInputDTO, LoginOutputDTO } from '../../dtos/reviewer/LoginDTO';
import { IReviewerRepository } from '../../../domain/repositories/IReviewerRepository';
import { IHashService } from '../../interfaces/services/IHashService';
import { ITokenService } from '../../interfaces/services/ITokenService';
import { AppError } from '../../../shared/errors/AppError';
import { HttpStatus } from '../../../shared/constants/HttpStatus';
import { ResponseMessages } from '../../../shared/constants/ResponseMessages';
export class LoginUseCase implements ILoginUseCase {
    constructor(private readonly _reviewerRepo: IReviewerRepository, private readonly _hashService: IHashService, private readonly _tokenService: ITokenService) {}
    async execute(data: LoginInputDTO): Promise<LoginOutputDTO> {
        const reviewer = await this._reviewerRepo.findByEmail(data.email.toLowerCase());
        if (!reviewer || !(await this._hashService.compare(data.password, reviewer.passwordHash))) throw new AppError(ResponseMessages.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
        return { reviewerId: reviewer.id, accessToken: this._tokenService.sign(reviewer.id) };
    }
}
