import { ApplicationStatus } from '../../domain/enums/ApplicationStatus';
import { Application } from '../../domain/entities/Application';
export interface ApplicationPersistence { businessName: string; registrationNumber: string; registrationExpiryDate: Date | null; ownerName: string; contactEmail: string; documentId: string | null; status: ApplicationStatus; decisionReason: string | null; }
export class ApplicationMapper {
    static toDomain(id: string, data: ApplicationPersistence): Application { return new Application(id, data.businessName, data.registrationNumber, data.registrationExpiryDate, data.ownerName, data.contactEmail, data.documentId, data.status, data.decisionReason); }
    static toPersistence(entity: Application): ApplicationPersistence { return { businessName: entity.businessName, registrationNumber: entity.registrationNumber, registrationExpiryDate: entity.registrationExpiryDate, ownerName: entity.ownerName, contactEmail: entity.contactEmail, documentId: entity.documentId, status: entity.status, decisionReason: entity.decisionReason }; }
}
