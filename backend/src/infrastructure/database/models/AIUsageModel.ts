import { Schema, model } from 'mongoose';
import { AIUsagePersistence } from '../../../application/mappers/AIUsageMapper';
const schema = new Schema<AIUsagePersistence>({
    date: { type: String, required: true, unique: true },
    requestCount: { type: Number, required: true }
}, { timestamps: true });
export const AIUsageModel = model<AIUsagePersistence>('AIUsage', schema);
