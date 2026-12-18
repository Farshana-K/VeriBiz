import { AIReviewMode } from '@/domain/enums/AIReviewMode';
import mongoose, { Types, Document, Schema, Model } from 'mongoose';
export interface IAIReview extends Document {
    _id: Types.ObjectId;
    applicationId: string;
    mode: AIReviewMode;
    summary: string;
    findings: { field: string; result: string; explanation: string }[];
    verified: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const AIReviewSchema: Schema<IAIReview> = new Schema<IAIReview>({
    applicationId: { type: String, required: true, unique: true },
    mode: { type: String, required: true, enum: Object.values(AIReviewMode) },
    summary: { type: String, required: true },
    findings: { type: [{ _id: false, field: String, result: String, explanation: String }], required: true },
    verified: { type: Boolean, required: true }
}, { timestamps: true });
export const AIReviewModel: Model<IAIReview> = mongoose.model<IAIReview>('AIReview', AIReviewSchema);
