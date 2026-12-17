import { HttpStatus } from '../constants/HttpStatus';
export class AppError extends Error { constructor(message: string, public readonly statusCode: HttpStatus) { super(message); this.name = 'AppError'; } }
