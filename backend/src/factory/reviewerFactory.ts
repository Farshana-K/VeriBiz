import { ReviewerRepository } from "../infrastructure/repositories/ReviewerRepository";
import { BcryptHashService } from "../infrastructure/services/BcryptHashService";
import { JwtTokenService } from "../infrastructure/services/JwtTokenService";
import { LoginUseCase } from "../application/usecases/reviewer/LoginUseCase";
import { LoginController } from "../presentation/controllers/reviewer/LoginController";
export function createLoginController(): LoginController {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32)
    throw new Error("JWT_SECRET must contain at least 32 characters");
  return new LoginController(
    new LoginUseCase(
      new ReviewerRepository(),
      new BcryptHashService(),
      new JwtTokenService(secret),
    ),
  );
}
