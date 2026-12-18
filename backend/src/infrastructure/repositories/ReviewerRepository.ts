import { Reviewer } from '@/domain/entities/Reviewer';
import { IReviewerRepository } from '@/domain/repositories/IReviewerRepository';
import { ReviewerMapper } from '@/application/mappers/ReviewerMapper';
import { IReviewer, ReviewerModel } from '@/infrastructure/database/models/ReviewerModel';
import { BaseRepository } from '@/infrastructure/repositories/BaseRepository';
export class ReviewerRepository extends BaseRepository<Reviewer, IReviewer> implements IReviewerRepository {
    constructor() { super(ReviewerModel); }
    async findByEmail(email: string): Promise<Reviewer | null> { const doc = await ReviewerModel.findOne({ email }); return doc ? this.mapToEntity(doc) : null; }
    async storeRefreshToken(id: string, hash: string): Promise<void> {
        await this._model.updateOne({ _id: id }, { $set: { refreshTokenHash: hash } });
    }
    async rotateRefreshToken(id: string, previousHash: string, nextHash: string): Promise<boolean> {
        const result = await this._model.updateOne({ _id: id, refreshTokenHash: previousHash }, { $set: { refreshTokenHash: nextHash } });
        return result.modifiedCount === 1;
    }
    async revokeRefreshToken(id: string, hash: string): Promise<void> {
        await this._model.updateOne({ _id: id, refreshTokenHash: hash }, { $unset: { refreshTokenHash: '' } });
    }
    protected mapToEntity(doc: IReviewer): Reviewer {
        return ReviewerMapper.toEntity(doc);
    }

    protected mapToPersistence(entity: Reviewer): Partial<IReviewer> {
        return ReviewerMapper.toDocument(entity);
    }
}
