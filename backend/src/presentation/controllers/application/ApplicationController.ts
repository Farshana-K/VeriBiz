import { Request, Response, NextFunction } from "express";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import { sendSuccess } from "@/shared/responses/ApiResponse";
import { ISaveDraftUseCase } from "@/application/interfaces/application/ISaveDraftUseCase";
import { ISubmitApplicationUseCase } from "@/application/interfaces/application/ISubmitApplicationUseCase";
import {
  draftSchema,
  submitSchema,
  tokenSchema,
} from "@/presentation/schemas/application/applicationSchema";
export class ApplicationController {
  constructor(
    private _saveDraft: ISaveDraftUseCase,
    private _submit: ISubmitApplicationUseCase,
  ) {}

  saveDraft = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<Response | void> => {
    try {
      const data = draftSchema.parse(req.body);
      const token = req.header("X-Draft-Token");
      const file = req.file;
      const result = await this._saveDraft.execute({
        ...data,
        token: token ? tokenSchema.parse(token) : undefined,
        document: file
          ? {
              name: file.originalname,
              mimeType: file.mimetype,
              content: file.buffer,
            }
          : undefined,
      });
      return sendSuccess(
        res,
        HttpStatus.CREATED,
        ResponseMessages.SUCCESS,
        result,
      );
    } catch (error) {
      next(error);
    }
  };

  submit = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<Response | void> => {
    try {
      const data = submitSchema.parse(req.body);
      const token = req.header("X-Draft-Token");
      const file = req.file;
      const result = await this._submit.execute({
        ...data,
        token: token ? tokenSchema.parse(token) : undefined,
        document: file
          ? {
              name: file.originalname,
              mimeType: file.mimetype,
              content: file.buffer,
            }
          : undefined,
      });
      return sendSuccess(
        res,
        HttpStatus.CREATED,
        ResponseMessages.SUCCESS,
        result,
      );
    } catch (error) {
      next(error);
    }
  };
}
