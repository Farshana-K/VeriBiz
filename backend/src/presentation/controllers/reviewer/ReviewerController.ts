import { Request, Response, NextFunction } from 'express';
import { HttpStatus } from '@/shared/constants/HttpStatus';
import { ResponseMessages } from '@/shared/constants/ResponseMessages';
import { sendSuccess } from '@/shared/responses/ApiResponse';
import { IListApplicationsUseCase } from '@/application/interfaces/reviewer/IListApplicationsUseCase';
import { IGetApplicationUseCase } from '@/application/interfaces/reviewer/IGetApplicationUseCase';
import { IDecideApplicationUseCase } from '@/application/interfaces/reviewer/IDecideApplicationUseCase';
import { IReviewApplicationUseCase } from '@/application/interfaces/ai/IReviewApplicationUseCase';
import { IGetReviewerUseCase } from '@/application/interfaces/reviewer/IGetReviewerUseCase';
import { IGetDocumentUseCase } from '@/application/interfaces/reviewer/IGetDocumentUseCase';
import { idSchema, listSchema, decisionSchema } from '@/presentation/schemas/application/applicationSchema';
export class ReviewerController {
    constructor(private _list: IListApplicationsUseCase, private _detail: IGetApplicationUseCase, private _decide: IDecideApplicationUseCase, private _retry: IReviewApplicationUseCase, private _me: IGetReviewerUseCase, private _document: IGetDocumentUseCase) {}

    list = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            const result = await this._list.execute(listSchema.parse(req.query));
            return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS, result);
        } catch (error) { next(error); }
    };

    detail = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            const result = await this._detail.execute(idSchema.parse(req.params));
            return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS, result);
        } catch (error) { next(error); }
    };

    decide = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            const result = await this._decide.execute({ ...idSchema.parse(req.params), ...decisionSchema.parse(req.body) });
            return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS, result);
        } catch (error) { next(error); }
    };

    retry = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            const result = await this._retry.execute(idSchema.parse(req.params));
            return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS, result);
        } catch (error) { next(error); }
    };

    me = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            const result = await this._me.execute({ id: req.reviewer!.id });
            return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS, result);
        } catch (error) { next(error); }
    };

    document = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            const result = await this._document.execute(idSchema.parse(req.params));
            res.setHeader('X-Content-Type-Options', 'nosniff');
            res.attachment(result.name || 'registration-document');
            return res.type(result.mimeType).send(result.content);
        } catch (error) { next(error); }
    };
}
