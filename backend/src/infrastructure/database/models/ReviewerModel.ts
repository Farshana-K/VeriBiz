import mongoose, { Types, Document, Schema, Model } from 'mongoose';
export interface IReviewer extends Document {
    _id: Types.ObjectId;
    email: string;
    passwordHash: string;
    refreshTokenHash?: string;
    createdAt: Date;
    updatedAt: Date;
}

const ReviewerSchema: Schema<IReviewer> = new Schema<IReviewer>({
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    refreshTokenHash: { type: String, select: false }
}, { timestamps: true });
export const ReviewerModel: Model<IReviewer> = mongoose.model<IReviewer>('Reviewer', ReviewerSchema);
