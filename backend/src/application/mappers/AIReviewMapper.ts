import type { IAIReview } from '@/infrastructure/database/models/AIReviewModel';
import { AIReviewMode } from '@/domain/enums/AIReviewMode';
import { AIReview } from '@/domain/entities/AIReview';
export class AIReviewMapper {
    static toEntity(data: IAIReview): AIReview { return new AIReview(String(data._id), data.applicationId, data.mode, data.summary, data.findings, data.verified); }
    static toDocument(entity: AIReview): Partial<IAIReview> { return { applicationId: entity.getApplicationId(), mode: entity.getMode(), summary: entity.getSummary(), findings: entity.getFindings(), verified: entity.getVerified() }; }
}
