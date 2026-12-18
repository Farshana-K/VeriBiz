import mongoose, { Types, Document, Schema, Model } from 'mongoose';
export interface IEmailVerification extends Document {
    _id: Types.ObjectId;
    email: string;
    otpHash: string;
    attempts: number;
    expiresAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

const EmailVerificationSchema: Schema<IEmailVerification> = new Schema<IEmailVerification>({
    email: { type: String, required: true, unique: true },
    attempts: { type: Number, default: 0 },
    otpHash: { type: String, required: true },
    expiresAt: { type: Date, required: true, expires: 0 }
}, { timestamps: true });
export const EmailVerificationModel: Model<IEmailVerification> = mongoose.model<IEmailVerification>('EmailVerification', EmailVerificationSchema);
