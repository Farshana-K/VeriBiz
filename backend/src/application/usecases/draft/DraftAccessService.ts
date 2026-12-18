import { randomBytes, createHash } from "node:crypto";
import { IDraftAccessService } from "@/application/interfaces/services/IDraftAccessService";
import { IDraftResumeTokenRepository } from "@/domain/repositories/IDraftResumeTokenRepository";
import { IApplicationRepository } from "@/domain/repositories/IApplicationRepository";
import { DraftResumeToken } from "@/domain/entities/DraftResumeToken";
import { Application } from "@/domain/entities/Application";
import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
export class DraftAccessService implements IDraftAccessService {
  constructor(
    private _tokenRepo: IDraftResumeTokenRepository,
    private _applicationRepo: IApplicationRepository,
  ) {}
  private hash(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }
  async resolve(token: string): Promise<Application> {
    const record = await this._tokenRepo.findValid(this.hash(token));
    const application = record
      ? await this._applicationRepo.findById(record.getApplicationId())
      : null;
    if (!application || application.getStatus() !== ApplicationStatus.DRAFT)
      throw new AppError(
        ResponseMessages.INVALID_DRAFT_TOKEN,
        HttpStatus.UNAUTHORIZED,
      );
    return application;
  }
  async issue(application: Application): Promise<string> {
    const token = randomBytes(32).toString("hex");
    await this._tokenRepo.create(
      new DraftResumeToken(
        "",
        application.getId(),
        this.hash(token),
        new Date(Date.now() + 7 * 86400000),
      ),
    );
    return token;
  }
  async revoke(id: string): Promise<void> {
    await this._tokenRepo.revoke(id);
  }
}
