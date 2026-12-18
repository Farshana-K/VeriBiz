import { AIUsage } from '@/domain/entities/AIUsage';
import { IAIUsageRepository } from '@/domain/repositories/IAIUsageRepository';
import { AIUsageMapper } from '@/application/mappers/AIUsageMapper';
import { IAIUsage, AIUsageModel } from '@/infrastructure/database/models/AIUsageModel';
import { BaseRepository } from '@/infrastructure/repositories/BaseRepository';
export class AIUsageRepository extends BaseRepository<AIUsage, IAIUsage> implements IAIUsageRepository {
    constructor() { super(AIUsageModel); }
    async reserve(date: string, limit: number): Promise<boolean> {
        if (limit <= 0) return false;
        try { await this._model.updateOne({ date }, { $setOnInsert: { requestCount: 0 } }, { upsert: true }); } catch (error) { if ((error as { code?: number }).code !== 11000) throw error; }
        const result = await this._model.updateOne({ date, requestCount: { $lt: limit } }, { $inc: { requestCount: 1 } });
        return result.modifiedCount === 1;
    }
    protected mapToEntity(doc: IAIUsage): AIUsage {
        return AIUsageMapper.toEntity(doc);
    }

    protected mapToPersistence(entity: AIUsage): Partial<IAIUsage> {
        return AIUsageMapper.toDocument(entity);
    }
}
