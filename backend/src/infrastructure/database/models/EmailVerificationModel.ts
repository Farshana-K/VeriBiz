import { Schema, model } from 'mongoose';
import { EmailVerificationPersistence } from '../../../application/mappers/EmailVerificationMapper';
const schema = new Schema<EmailVerificationPersistence>({
    email: { type: String, required: true },
    otpHash: { type: String, required: true },
    expiresAt: { type: Date, required: true }
}, { timestamps: true });
export const EmailVerificationModel = model<EmailVerificationPersistence>('EmailVerification', schema);
