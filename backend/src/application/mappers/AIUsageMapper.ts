import { AIUsage } from '../../domain/entities/AIUsage';
export interface AIUsagePersistence { date: string; requestCount: number; }
export class AIUsageMapper {
    static toDomain(id: string, data: AIUsagePersistence): AIUsage { return new AIUsage(id, data.date, data.requestCount); }
    static toPersistence(entity: AIUsage): AIUsagePersistence { return { date: entity.date, requestCount: entity.requestCount }; }
}
