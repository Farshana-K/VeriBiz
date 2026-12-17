import { AIUsage } from '../../domain/entities/AIUsage';
import { IAIUsageRepository } from '../../domain/repositories/IAIUsageRepository';
import { AIUsageMapper, AIUsagePersistence } from '../../application/mappers/AIUsageMapper';
import { AIUsageModel } from '../database/models/AIUsageModel';
import { BaseRepository } from './BaseRepository';
export class AIUsageRepository extends BaseRepository<AIUsage, AIUsagePersistence> implements IAIUsageRepository {
    constructor() { super(AIUsageModel, AIUsageMapper.toDomain, AIUsageMapper.toPersistence); }
}
