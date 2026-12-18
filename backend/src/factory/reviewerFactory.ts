import { RefreshTokenUseCase } from '@/application/usecases/reviewer/RefreshTokenUseCase';
import { LogoutUseCase } from '@/application/usecases/reviewer/LogoutUseCase';
import { ReviewerRepository } from '@/infrastructure/repositories/ReviewerRepository';
import { BcryptHashService } from '@/infrastructure/services/BcryptHashService';
import { JwtTokenService } from '@/infrastructure/services/JwtTokenService';
import { LoginUseCase } from '@/application/usecases/reviewer/LoginUseCase';
import { LoginController } from '@/presentation/controllers/reviewer/LoginController';

const reviewerRepository = new ReviewerRepository();
const hashService = new BcryptHashService();
const secret = process.env.JWT_ACCESS_SECRET ?? process.env.JWT_SECRET;
const refreshSecret = process.env.JWT_REFRESH_SECRET;
if (!refreshSecret || refreshSecret.length < 32 || refreshSecret === secret) throw new Error('JWT_REFRESH_SECRET must be distinct and at least 32 characters');
if (!secret || secret.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters');
export const tokenService = new JwtTokenService(secret, refreshSecret);
const loginUseCase = new LoginUseCase(reviewerRepository, hashService, tokenService);
const refreshUseCase = new RefreshTokenUseCase(reviewerRepository, tokenService);
const logoutUseCase = new LogoutUseCase(reviewerRepository, tokenService);
export const loginController = new LoginController(loginUseCase, refreshUseCase, logoutUseCase);
