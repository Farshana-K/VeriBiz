import { Request, Response, NextFunction } from 'express';
import { TokenExpiredError } from 'jsonwebtoken';
import { ITokenService } from '@/application/interfaces/services/ITokenService';
import { AppError } from '@/shared/errors/AppError';
import { HttpStatus } from '@/shared/constants/HttpStatus';
import { ResponseMessages } from '@/shared/constants/ResponseMessages';

export function authReviewerHandler(tokenService: ITokenService) {
    return (req: Request, _res: Response, next: NextFunction): void => {
        const token: unknown = req.cookies?.accessToken;
        if (typeof token !== 'string') {
            next(new AppError(ResponseMessages.UNAUTHORIZED, HttpStatus.UNAUTHORIZED));
            return;
        }
        try {
            req.reviewer = { id: tokenService.verify(token) };
            next();
        } catch (error) {
            next(new AppError(error instanceof TokenExpiredError ? ResponseMessages.ACCESS_TOKEN_EXPIRED : ResponseMessages.UNAUTHORIZED, HttpStatus.UNAUTHORIZED));
        }
    };
}
