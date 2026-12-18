import { IVerifyRecoveryUseCase } from "@/application/interfaces/draft/IVerifyRecoveryUseCase";
import {
  VerifyRecoveryInputDTO,
  VerifyRecoveryOutputDTO,
} from "@/application/dtos/draft/VerifyRecoveryDTO";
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
export class VerifyRecoveryUseCase implements IVerifyRecoveryUseCase {
  constructor(
    private _otpRepo: IEmailVerificationRepository,
    private _hash: IHashService,
    private _applicationRepo: IApplicationRepository,
    private _draftAccess: IDraftAccessService,
    private _notification: INotificationService,
  ) {}
  async execute(
    input: VerifyRecoveryInputDTO,
  ): Promise<VerifyRecoveryOutputDTO> {
    const record = await this._otpRepo.reserveAttempt(input.email);
    if (
      !record ||
      !(await this._hash.compare(input.otp, record.getOtpHash())) ||
      !(await this._otpRepo.consume(record.getId(), record.getOtpHash()))
    )
      throw new AppError(ResponseMessages.INVALID_OTP, HttpStatus.BAD_REQUEST);
    for (const application of await this._applicationRepo.findDrafts(
      input.email,
    )) {
      const token = await this._draftAccess.issue(application);
      await this._notification.draft(application, token);
    }
  }
}
