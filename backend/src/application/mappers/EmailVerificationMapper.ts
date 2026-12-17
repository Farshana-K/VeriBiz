import { EmailVerification } from '../../domain/entities/EmailVerification';
export interface EmailVerificationPersistence { email: string; otpHash: string; expiresAt: Date; }
export class EmailVerificationMapper {
    static toDomain(id: string, data: EmailVerificationPersistence): EmailVerification { return new EmailVerification(id, data.email, data.otpHash, data.expiresAt); }
    static toPersistence(entity: EmailVerification): EmailVerificationPersistence { return { email: entity.email, otpHash: entity.otpHash, expiresAt: entity.expiresAt }; }
}
