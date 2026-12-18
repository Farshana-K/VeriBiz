import { Response } from 'express';
import { HttpStatus } from '@/shared/constants/HttpStatus';

export class ApiResponse<T> {
    constructor(public readonly success: boolean, public readonly message: string, public readonly data?: T) {}
}

export function sendSuccess<T>(res: Response, status: HttpStatus, message: string, data?: T): Response {
    return res.status(status).json(new ApiResponse(true, message, data));
}

export function sendError(res: Response, status: HttpStatus, message: string): Response {
    return res.status(status).json(new ApiResponse(false, message));
}
