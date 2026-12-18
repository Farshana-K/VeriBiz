import type { IDraftResumeToken } from '@/infrastructure/database/models/DraftResumeTokenModel';
import { DraftResumeToken } from '@/domain/entities/DraftResumeToken';
export class DraftResumeTokenMapper {
    static toEntity(data: IDraftResumeToken): DraftResumeToken { return new DraftResumeToken(String(data._id), data.applicationId, data.tokenHash, data.expiresAt); }
    static toDocument(entity: DraftResumeToken): Partial<IDraftResumeToken> { return { applicationId: entity.getApplicationId(), tokenHash: entity.getTokenHash(), expiresAt: entity.getExpiresAt() }; }
}
