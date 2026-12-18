import { DraftResumeToken } from '@/domain/entities/DraftResumeToken';
import { IBaseRepository } from '@/domain/repositories/IBaseRepository';
export interface IDraftResumeTokenRepository extends IBaseRepository<DraftResumeToken> { findValid(hash: string): Promise<DraftResumeToken | null>; revoke(applicationId: string): Promise<void>; }
