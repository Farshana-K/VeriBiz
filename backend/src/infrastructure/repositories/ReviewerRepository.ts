import { Reviewer } from '../../domain/entities/Reviewer';
import { IReviewerRepository } from '../../domain/repositories/IReviewerRepository';
import { ReviewerMapper, ReviewerPersistence } from '../../application/mappers/ReviewerMapper';
import { ReviewerModel } from '../database/models/ReviewerModel';
import { BaseRepository } from './BaseRepository';
export class ReviewerRepository extends BaseRepository<Reviewer, ReviewerPersistence> implements IReviewerRepository {
    constructor() { super(ReviewerModel, ReviewerMapper.toDomain, ReviewerMapper.toPersistence); }
    async findByEmail(email: string): Promise<Reviewer | null> { const doc = await ReviewerModel.findOne({ email }); return doc ? ReviewerMapper.toDomain(String(doc._id), doc.toObject()) : null; }
}
