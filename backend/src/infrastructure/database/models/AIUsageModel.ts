import mongoose, { Types, Document, Schema, Model } from 'mongoose';
export interface IAIUsage extends Document {
    _id: Types.ObjectId;
    date: string;
    requestCount: number;
    createdAt: Date;
    updatedAt: Date;
}

const AIUsageSchema: Schema<IAIUsage> = new Schema<IAIUsage>({
    date: { type: String, required: true, unique: true },
    requestCount: { type: Number, required: true }
}, { timestamps: true });
export const AIUsageModel: Model<IAIUsage> = mongoose.model<IAIUsage>('AIUsage', AIUsageSchema);
