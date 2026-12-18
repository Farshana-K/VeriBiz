import { IAIUsageService } from '@/application/interfaces/services/IAIUsageService';
import { IAIUsageRepository } from '@/domain/repositories/IAIUsageRepository';
export class AIUsageService implements IAIUsageService {
    constructor(private _usageRepo: IAIUsageRepository) {}
    async reserveUsage(): Promise<boolean> { const limit = Number(process.env.AI_DAILY_LIMIT ?? 2); return this._usageRepo.reserve(new Date().toISOString().slice(0, 10), Number.isSafeInteger(limit) && limit >= 0 ? limit : 0); }
}
