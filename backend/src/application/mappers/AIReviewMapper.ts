import { AIReviewMode } from '../../domain/enums/AIReviewMode';
import { AIReview } from '../../domain/entities/AIReview';
export interface AIReviewPersistence { applicationId: string; mode: AIReviewMode; summary: string; findings: string[]; verified: boolean; }
export class AIReviewMapper {
    static toDomain(id: string, data: AIReviewPersistence): AIReview { return new AIReview(id, data.applicationId, data.mode, data.summary, data.findings, data.verified); }
    static toPersistence(entity: AIReview): AIReviewPersistence { return { applicationId: entity.applicationId, mode: entity.mode, summary: entity.summary, findings: entity.findings, verified: entity.verified }; }
}
