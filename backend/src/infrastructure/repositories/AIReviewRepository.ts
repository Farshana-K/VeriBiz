import { AIReview } from '../../domain/entities/AIReview';
import { IAIReviewRepository } from '../../domain/repositories/IAIReviewRepository';
import { AIReviewMapper, AIReviewPersistence } from '../../application/mappers/AIReviewMapper';
import { AIReviewModel } from '../database/models/AIReviewModel';
import { BaseRepository } from './BaseRepository';
export class AIReviewRepository extends BaseRepository<AIReview, AIReviewPersistence> implements IAIReviewRepository {
    constructor() { super(AIReviewModel, AIReviewMapper.toDomain, AIReviewMapper.toPersistence); }
}
