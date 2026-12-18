import { Reviewer } from '@/domain/entities/Reviewer';
import { IBaseRepository } from '@/domain/repositories/IBaseRepository';
export interface IReviewerRepository extends IBaseRepository<Reviewer> { findByEmail(email: string): Promise<Reviewer | null>;
    storeRefreshToken(id: string, hash: string): Promise<void>;
    rotateRefreshToken(id: string, previousHash: string, nextHash: string): Promise<boolean>;
    revokeRefreshToken(id: string, hash: string): Promise<void>; }
