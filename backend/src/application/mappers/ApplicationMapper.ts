import type { IApplication } from '@/infrastructure/database/models/ApplicationModel';
import { ApplicationStatus } from '@/domain/enums/ApplicationStatus';
import { Application } from '@/domain/entities/Application';
export class ApplicationMapper {
    static toEntity(data: IApplication): Application { return new Application(String(data._id), data.businessName, data.registrationNumber, data.registrationExpiryDate, data.ownerName, data.contactEmail, data.documentId, data.status, data.decisionReason, data.documentName, data.createdAt); }
    static toDocument(entity: Application): Partial<IApplication> { return { businessName: entity.getBusinessName(), registrationNumber: entity.getRegistrationNumber(), registrationExpiryDate: entity.getRegistrationExpiryDate(), ownerName: entity.getOwnerName(), contactEmail: entity.getContactEmail(), documentId: entity.getDocumentId(), documentName: entity.getDocumentName(), status: entity.getStatus(), decisionReason: entity.getDecisionReason() }; }
}
