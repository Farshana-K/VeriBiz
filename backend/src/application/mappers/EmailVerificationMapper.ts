import type { IEmailVerification } from '@/infrastructure/database/models/EmailVerificationModel';
import { EmailVerification } from '@/domain/entities/EmailVerification';
export class EmailVerificationMapper {
    static toEntity(data: IEmailVerification): EmailVerification { return new EmailVerification(String(data._id), data.email, data.otpHash, data.expiresAt); }
    static toDocument(entity: EmailVerification): Partial<IEmailVerification> { return { email: entity.getEmail(), otpHash: entity.getOtpHash(), expiresAt: entity.getExpiresAt() }; }
}
