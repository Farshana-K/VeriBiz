import { ApplicationStatus } from '../../../domain/enums/ApplicationStatus';
import { Schema, model } from 'mongoose';
import { ApplicationPersistence } from '../../../application/mappers/ApplicationMapper';
const schema = new Schema<ApplicationPersistence>({
    businessName: { type: String, required: false },
    registrationNumber: { type: String, required: false },
    registrationExpiryDate: { type: Date, required: false, default: null },
    ownerName: { type: String, required: false },
    contactEmail: { type: String, required: true },
    documentId: { type: String, required: false, default: null },
    status: { type: String, required: true, enum: Object.values(ApplicationStatus) },
    decisionReason: { type: String, required: false, default: null }
}, { timestamps: true });
export const ApplicationModel = model<ApplicationPersistence>('Application', schema);
