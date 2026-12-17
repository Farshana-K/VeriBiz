import { Reviewer } from '../../domain/entities/Reviewer';
export interface ReviewerPersistence { email: string; passwordHash: string; }
export class ReviewerMapper {
    static toDomain(id: string, data: ReviewerPersistence): Reviewer { return new Reviewer(id, data.email, data.passwordHash); }
    static toPersistence(entity: Reviewer): ReviewerPersistence { return { email: entity.email, passwordHash: entity.passwordHash }; }
}
