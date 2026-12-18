import { Request, Response, NextFunction } from 'express';
import { cookieOptions } from '@/shared/constants/CookieOptions';
import { ILoginUseCase } from '@/application/interfaces/reviewer/ILoginUseCase';
import { IRefreshTokenUseCase } from '@/application/interfaces/reviewer/IRefreshTokenUseCase';
import { ILogoutUseCase } from '@/application/interfaces/reviewer/ILogoutUseCase';
import { loginSchema } from '@/presentation/schemas/reviewer/loginSchema';
import { HttpStatus } from '@/shared/constants/HttpStatus';
import { ResponseMessages } from '@/shared/constants/ResponseMessages';
import { sendSuccess } from '@/shared/responses/ApiResponse';
import { z } from 'zod';
const refreshCookieSchema = z.string().max(4096).optional();
export class LoginController {
    constructor(private readonly _loginUseCase: ILoginUseCase, private readonly _refreshUseCase: IRefreshTokenUseCase, private readonly _logoutUseCase: ILogoutUseCase) {}
    private setTokens(res: Response, result: { accessToken: string; refreshToken: string }): void {
        res.cookie('accessToken', result.accessToken, { ...cookieOptions(), maxAge: 900000 });
        res.cookie('refreshToken', result.refreshToken, { ...cookieOptions(), maxAge: 604800000 });
    }
    logout = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            await this._logoutUseCase.execute({ refreshToken: refreshCookieSchema.parse(req.cookies?.refreshToken) });
            res.clearCookie('accessToken', cookieOptions());
            res.clearCookie('refreshToken', cookieOptions());
            return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS);
        } catch (error) { next(error); }
    };
    refresh = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            const result = await this._refreshUseCase.execute({ refreshToken: refreshCookieSchema.parse(req.cookies?.refreshToken) });
            this.setTokens(res, result);
            return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS, { reviewerId: result.reviewerId });
        } catch (error) { next(error); }
    };
    handle = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            const result = await this._loginUseCase.execute(loginSchema.parse(req.body));
            this.setTokens(res, result);
            return sendSuccess(res, HttpStatus.OK, ResponseMessages.SUCCESS, { reviewerId: result.reviewerId });
        } catch (error) { next(error); }
    };
}
