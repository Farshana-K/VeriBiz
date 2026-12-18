import { Application } from '@/domain/entities/Application';
import { AIReview } from '@/domain/entities/AIReview';
import { ApplicationDetailDTO } from '@/application/dtos/application/ApplicationDTO';
export class ApplicationOutputMapper {
    static toDTO(entity: Application, review?: AIReview | null): ApplicationDetailDTO {
        return { id: entity.getId(), businessName: entity.getBusinessName(), registrationNumber: entity.getRegistrationNumber(), registrationExpiryDate: entity.getRegistrationExpiryDate()?.toISOString().slice(0, 10) ?? '', ownerName: entity.getOwnerName(), contactEmail: entity.getContactEmail(), documentName: entity.getDocumentName(), status: entity.getStatus(), createdAt: entity.getCreatedAt()?.toISOString(), decisionReason: entity.getDecisionReason() ?? undefined, ...(review ? { aiReview: { mode: review.getMode(), summary: review.getSummary(), findings: review.getFindings(), verified: review.getVerified() } } : {}) };
    }
}
