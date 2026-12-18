import { DraftResumeToken } from '@/domain/entities/DraftResumeToken';
import { IDraftResumeTokenRepository } from '@/domain/repositories/IDraftResumeTokenRepository';
import { DraftResumeTokenMapper } from '@/application/mappers/DraftResumeTokenMapper';
import { IDraftResumeToken, DraftResumeTokenModel } from '@/infrastructure/database/models/DraftResumeTokenModel';
import { BaseRepository } from '@/infrastructure/repositories/BaseRepository';
export class DraftResumeTokenRepository extends BaseRepository<DraftResumeToken, IDraftResumeToken> implements IDraftResumeTokenRepository {
    constructor() { super(DraftResumeTokenModel); }
    async findValid(hash: string): Promise<DraftResumeToken | null> { const doc = await this._model.findOne({ tokenHash: hash, expiresAt: { $gt: new Date() } }); return doc ? this.mapToEntity(doc) : null; }
    async revoke(applicationId: string): Promise<void> { await this._model.deleteMany({ applicationId }); }
    protected mapToEntity(doc: IDraftResumeToken): DraftResumeToken {
        return DraftResumeTokenMapper.toEntity(doc);
    }

    protected mapToPersistence(entity: DraftResumeToken): Partial<IDraftResumeToken> {
        return DraftResumeTokenMapper.toDocument(entity);
    }
}
