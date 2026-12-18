import { IRequestRecoveryUseCase } from "@/application/interfaces/draft/IRequestRecoveryUseCase";
import {
  RequestRecoveryInputDTO,
  RequestRecoveryOutputDTO,
} from "@/application/dtos/draft/RequestRecoveryDTO";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { IDraftAccessService } from "@/application/interfaces/services/IDraftAccessService";
import { INotificationService } from "@/application/interfaces/services/INotificationService";
import { IApplicationRepository } from "@/domain/repositories/IApplicationRepository";
import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationOutputMapper } from "@/application/mappers/ApplicationOutputMapper";
import { IEmailVerificationRepository } from "@/domain/repositories/IEmailVerificationRepository";
import { IHashService } from "@/application/interfaces/services/IHashService";
import { EmailVerification } from "@/domain/entities/EmailVerification";
import { randomInt } from "node:crypto";
export class RequestRecoveryUseCase implements IRequestRecoveryUseCase {
  constructor(
    private _otpRepo: IEmailVerificationRepository,
    private _hash: IHashService,
    private _notification: INotificationService,
  ) {}
  async execute(
    input: RequestRecoveryInputDTO,
  ): Promise<RequestRecoveryOutputDTO> {
    if (await this._otpRepo.findByEmail(input.email)) return;
    const code = String(randomInt(100000, 1000000));
    await this._otpRepo.replace(
      new EmailVerification(
        "",
        input.email,
        await this._hash.hash(code),
        new Date(Date.now() + 600000),
      ),
    );
    await this._notification
      .otp(input.email, code)
      .catch(() => console.error("Recovery email failed"));
  }
}
