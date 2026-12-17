import { Request, Response } from 'express';
import { ILoginUseCase } from '../../../application/interfaces/reviewer/ILoginUseCase';
import { loginSchema } from '../../schemas/reviewer/loginSchema';
import { AppError } from '../../../shared/errors/AppError';
import { HttpStatus } from '../../../shared/constants/HttpStatus';
import { ResponseMessages } from '../../../shared/constants/ResponseMessages';
import { ApiResponse } from '../../../shared/responses/ApiResponse';
export class LoginController { constructor(private readonly _loginUseCase: ILoginUseCase) {} async handle(req: Request, res: Response): Promise<void> { const parsed = loginSchema.safeParse(req.body); if (!parsed.success) throw new AppError(ResponseMessages.INVALID_INPUT, HttpStatus.BAD_REQUEST); const result = await this._loginUseCase.execute(parsed.data); res.cookie('accessToken', result.accessToken, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 900000 }); res.status(HttpStatus.OK).json(new ApiResponse(true, ResponseMessages.SUCCESS, { reviewerId: result.reviewerId })); } }
