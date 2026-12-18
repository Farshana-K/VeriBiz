import { AIReview } from '@/domain/entities/AIReview';
import { IBaseRepository } from '@/domain/repositories/IBaseRepository';
export interface IAIReviewRepository extends IBaseRepository<AIReview> { findByApplication(id: string): Promise<AIReview | null>; save(entity: AIReview): Promise<AIReview>; }
