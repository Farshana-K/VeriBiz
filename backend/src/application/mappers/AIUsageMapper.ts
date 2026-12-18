import type { IAIUsage } from '@/infrastructure/database/models/AIUsageModel';
import { AIUsage } from '@/domain/entities/AIUsage';
export class AIUsageMapper {
    static toEntity(data: IAIUsage): AIUsage { return new AIUsage(String(data._id), data.date, data.requestCount); }
    static toDocument(entity: AIUsage): Partial<IAIUsage> { return { date: entity.getDate(), requestCount: entity.getRequestCount() }; }
}
