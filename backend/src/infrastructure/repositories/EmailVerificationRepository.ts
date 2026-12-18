import { EmailVerification } from '@/domain/entities/EmailVerification';
import { IEmailVerificationRepository } from '@/domain/repositories/IEmailVerificationRepository';
import { EmailVerificationMapper } from '@/application/mappers/EmailVerificationMapper';
import { IEmailVerification, EmailVerificationModel } from '@/infrastructure/database/models/EmailVerificationModel';
import { BaseRepository } from '@/infrastructure/repositories/BaseRepository';
export class EmailVerificationRepository extends BaseRepository<EmailVerification, IEmailVerification> implements IEmailVerificationRepository {
    constructor() { super(EmailVerificationModel); }
    async findByEmail(email: string): Promise<EmailVerification | null> { const doc = await this._model.findOne({ email, expiresAt: { $gt: new Date() } }); return doc ? this.mapToEntity(doc) : null; }
    async replace(entity: EmailVerification): Promise<void> { await this._model.updateOne({ email: entity.getEmail() }, { $set: { ...this.mapToPersistence(entity), attempts: 0 } }, { upsert: true }); }
    async reserveAttempt(email: string): Promise<EmailVerification | null> { const doc = await this._model.findOneAndUpdate({ email, expiresAt: { $gt: new Date() }, attempts: { $lt: 5 } }, { $inc: { attempts: 1 } }, { new: true }); return doc ? this.mapToEntity(doc) : null; }
    async consume(id: string, hash: string): Promise<boolean> { return (await this._model.deleteOne({ _id: id, otpHash: hash, expiresAt: { $gt: new Date() } })).deletedCount === 1; }
    protected mapToEntity(doc: IEmailVerification): EmailVerification {
        return EmailVerificationMapper.toEntity(doc);
    }

    protected mapToPersistence(entity: EmailVerification): Partial<IEmailVerification> {
        return EmailVerificationMapper.toDocument(entity);
    }
}
