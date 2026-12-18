import mongoose, { Types, Document, Schema, Model } from 'mongoose';
export interface IDraftResumeToken extends Document {
    _id: Types.ObjectId;
    applicationId: string;
    tokenHash: string;
    expiresAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

const DraftResumeTokenSchema: Schema<IDraftResumeToken> = new Schema<IDraftResumeToken>({
    applicationId: { type: String, required: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true, expires: 0 }
}, { timestamps: true });
export const DraftResumeTokenModel: Model<IDraftResumeToken> = mongoose.model<IDraftResumeToken>('DraftResumeToken', DraftResumeTokenSchema);
