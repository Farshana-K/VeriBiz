import { AIUsage } from '@/domain/entities/AIUsage';
import { IBaseRepository } from '@/domain/repositories/IBaseRepository';
export interface IAIUsageRepository extends IBaseRepository<AIUsage> { reserve(date: string, limit: number): Promise<boolean>; }
