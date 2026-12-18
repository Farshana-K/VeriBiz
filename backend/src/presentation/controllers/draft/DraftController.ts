import { Request, Response, NextFunction } from "express";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { sendSuccess } from "@/shared/responses/ApiResponse";
import { IResumeDraftUseCase } from "@/application/interfaces/draft/IResumeDraftUseCase";
import { IRequestRecoveryUseCase } from "@/application/interfaces/draft/IRequestRecoveryUseCase";
import { IVerifyRecoveryUseCase } from "@/application/interfaces/draft/IVerifyRecoveryUseCase";
import { tokenSchema } from "@/presentation/schemas/application/applicationSchema";
import {
  recoverySchema,
  otpSchema,
} from "@/presentation/schemas/draft/draftSchema";
export class DraftController {
  constructor(
    private _resume: IResumeDraftUseCase,
    private _requestRecovery: IRequestRecoveryUseCase,
    private _verifyOtp: IVerifyRecoveryUseCase,
  ) {}

  resume = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<Response | void> => {
    try {
      const result = await this._resume.execute({
        token: tokenSchema.parse(req.params.token),
      });
      return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS, result);
    } catch (error) {
      next(error);
    }
  };

  requestRecovery = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<Response | void> => {
    try {
      const result = await this._requestRecovery.execute(
        recoverySchema.parse(req.body),
      );
      return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS, result);
    } catch (error) {
      next(error);
    }
  };

  verifyOtp = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<Response | void> => {
    try {
      const result = await this._verifyOtp.execute(otpSchema.parse(req.body));
      return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS, result);
    } catch (error) {
      next(error);
    }
  };
}
