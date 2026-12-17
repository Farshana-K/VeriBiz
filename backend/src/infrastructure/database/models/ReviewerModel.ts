import { Schema, model } from 'mongoose';
import { ReviewerPersistence } from '../../../application/mappers/ReviewerMapper';
const schema = new Schema<ReviewerPersistence>({
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true }
}, { timestamps: true });
export const ReviewerModel = model<ReviewerPersistence>('Reviewer', schema);
