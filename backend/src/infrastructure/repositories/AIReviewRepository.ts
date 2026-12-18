import { AIReview } from '@/domain/entities/AIReview';
import { IAIReviewRepository } from '@/domain/repositories/IAIReviewRepository';
import { AIReviewMapper } from '@/application/mappers/AIReviewMapper';
import { IAIReview, AIReviewModel } from '@/infrastructure/database/models/AIReviewModel';
import { BaseRepository } from '@/infrastructure/repositories/BaseRepository';
export class AIReviewRepository extends BaseRepository<AIReview, IAIReview> implements IAIReviewRepository {
    constructor() { super(AIReviewModel); }
    async findByApplication(id: string): Promise<AIReview | null> { const doc = await this._model.findOne({ applicationId: id }); return doc ? this.mapToEntity(doc) : null; }
    async save(entity: AIReview): Promise<AIReview> { const doc = await this._model.findOneAndUpdate({ applicationId: entity.getApplicationId() }, { $set: this.mapToPersistence(entity) }, { upsert: true, new: true }); return this.mapToEntity(doc!); }
    protected mapToEntity(doc: IAIReview): AIReview {
        return AIReviewMapper.toEntity(doc);
    }

    protected mapToPersistence(entity: AIReview): Partial<IAIReview> {
        return AIReviewMapper.toDocument(entity);
    }
}
