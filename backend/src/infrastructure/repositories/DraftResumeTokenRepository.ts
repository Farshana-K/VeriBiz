import { DraftResumeToken } from '../../domain/entities/DraftResumeToken';
import { IDraftResumeTokenRepository } from '../../domain/repositories/IDraftResumeTokenRepository';
import { DraftResumeTokenMapper, DraftResumeTokenPersistence } from '../../application/mappers/DraftResumeTokenMapper';
import { DraftResumeTokenModel } from '../database/models/DraftResumeTokenModel';
import { BaseRepository } from './BaseRepository';
export class DraftResumeTokenRepository extends BaseRepository<DraftResumeToken, DraftResumeTokenPersistence> implements IDraftResumeTokenRepository {
    constructor() { super(DraftResumeTokenModel, DraftResumeTokenMapper.toDomain, DraftResumeTokenMapper.toPersistence); }
}
