import { EmailVerification } from '@/domain/entities/EmailVerification';
import { IBaseRepository } from '@/domain/repositories/IBaseRepository';
export interface IEmailVerificationRepository extends IBaseRepository<EmailVerification> { findByEmail(email: string): Promise<EmailVerification | null>; replace(entity: EmailVerification): Promise<void>; reserveAttempt(email: string): Promise<EmailVerification | null>; consume(id: string, hash: string): Promise<boolean>; }
