import type { IReviewer } from '@/infrastructure/database/models/ReviewerModel';
import { Reviewer } from '@/domain/entities/Reviewer';
export class ReviewerMapper {
    static toEntity(data: IReviewer): Reviewer { return new Reviewer(String(data._id), data.email, data.passwordHash); }
    static toDocument(entity: Reviewer): Partial<IReviewer> { return { email: entity.getEmail(), passwordHash: entity.getPasswordHash() }; }
}
