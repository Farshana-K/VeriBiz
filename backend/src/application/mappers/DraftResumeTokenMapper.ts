import { DraftResumeToken } from '../../domain/entities/DraftResumeToken';
export interface DraftResumeTokenPersistence { applicationId: string; tokenHash: string; expiresAt: Date; }
export class DraftResumeTokenMapper {
    static toDomain(id: string, data: DraftResumeTokenPersistence): DraftResumeToken { return new DraftResumeToken(id, data.applicationId, data.tokenHash, data.expiresAt); }
    static toPersistence(entity: DraftResumeToken): DraftResumeTokenPersistence { return { applicationId: entity.applicationId, tokenHash: entity.tokenHash, expiresAt: entity.expiresAt }; }
}
