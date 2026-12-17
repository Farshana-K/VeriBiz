import { EmailVerification } from '../../domain/entities/EmailVerification';
import { IEmailVerificationRepository } from '../../domain/repositories/IEmailVerificationRepository';
import { EmailVerificationMapper, EmailVerificationPersistence } from '../../application/mappers/EmailVerificationMapper';
import { EmailVerificationModel } from '../database/models/EmailVerificationModel';
import { BaseRepository } from './BaseRepository';
export class EmailVerificationRepository extends BaseRepository<EmailVerification, EmailVerificationPersistence> implements IEmailVerificationRepository {
    constructor() { super(EmailVerificationModel, EmailVerificationMapper.toDomain, EmailVerificationMapper.toPersistence); }
}
