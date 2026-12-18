import { ApplicationStatus } from '@/domain/enums/ApplicationStatus';
import mongoose, { Types, Document, Schema, Model } from 'mongoose';
export interface IApplication extends Document {
    _id: Types.ObjectId;
    businessName: string;
    registrationNumber: string;
    registrationExpiryDate: Date | null;
    ownerName: string;
    contactEmail: string;
    documentName: string;
    documentId: string | null;
    status: ApplicationStatus;
    decisionReason: string | null;
    createdAt: Date;
    updatedAt: Date;
}

const ApplicationSchema: Schema<IApplication> = new Schema<IApplication>({
    businessName: { type: String, required: false, default: '' },
    registrationNumber: { type: String, required: false, default: '' },
    registrationExpiryDate: { type: Date, required: false, default: null },
    ownerName: { type: String, required: false, default: '' },
    contactEmail: { type: String, required: true },
    documentName: { type: String, default: '' },
    documentId: { type: String, required: false, default: null },
    status: { type: String, required: true, enum: Object.values(ApplicationStatus) },
    decisionReason: { type: String, required: false, default: null }
}, { timestamps: true });
ApplicationSchema.index({ createdAt: -1, _id: -1 });
ApplicationSchema.index({ status: 1, createdAt: -1, _id: -1 });
export const ApplicationModel: Model<IApplication> = mongoose.model<IApplication>('Application', ApplicationSchema);
