import { ErrorRequestHandler } from 'express';
import { AppError } from '../../shared/errors/AppError';
import { HttpStatus } from '../../shared/constants/HttpStatus';
import { ResponseMessages } from '../../shared/constants/ResponseMessages';
import { ApiResponse } from '../../shared/responses/ApiResponse';
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => { const known = error instanceof AppError; res.status(known ? error.statusCode : HttpStatus.INTERNAL_SERVER_ERROR).json(new ApiResponse(false, known ? error.message : ResponseMessages.INTERNAL_ERROR)); };
