import { Application } from '@/domain/entities/Application';
export interface INotificationService { draft(application: Application, token: string): Promise<void>; otp(email: string, code: string): Promise<void>; submitted(application: Application): Promise<void>; decision(application: Application): Promise<void>; }
