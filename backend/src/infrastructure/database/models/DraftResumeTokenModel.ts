import { Schema, model } from 'mongoose';
import { DraftResumeTokenPersistence } from '../../../application/mappers/DraftResumeTokenMapper';
const schema = new Schema<DraftResumeTokenPersistence>({
    applicationId: { type: String, required: true },
    tokenHash: { type: String, required: true },
    expiresAt: { type: Date, required: true }
}, { timestamps: true });
export const DraftResumeTokenModel = model<DraftResumeTokenPersistence>('DraftResumeToken', schema);
