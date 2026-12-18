import { ErrorRequestHandler, Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '@/shared/errors/AppError';
import { HttpStatus } from '@/shared/constants/HttpStatus';
import { ResponseMessages } from '@/shared/constants/ResponseMessages';
import { sendError } from '@/shared/responses/ApiResponse';

export const errorHandler: ErrorRequestHandler = (error: unknown, _req: Request, res: Response, next: NextFunction): void => {
    if (res.headersSent) { next(error); return; }
    if (error instanceof AppError) {
        sendError(res, error.statusCode, error.message);
        return;
    }
    if (error instanceof ZodError) {
        sendError(res, HttpStatus.BAD_REQUEST, error.issues[0]?.message ?? ResponseMessages.INVALID_INPUT);
        return;
    }
    console.error('Unhandled request error', error instanceof Error ? error.name : 'UnknownError');
    sendError(res, HttpStatus.INTERNAL_SERVER_ERROR, ResponseMessages.INTERNAL_ERROR);
};
