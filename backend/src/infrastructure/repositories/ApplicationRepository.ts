import { Application } from '../../domain/entities/Application';
import { IApplicationRepository } from '../../domain/repositories/IApplicationRepository';
import { ApplicationMapper, ApplicationPersistence } from '../../application/mappers/ApplicationMapper';
import { ApplicationModel } from '../database/models/ApplicationModel';
import { BaseRepository } from './BaseRepository';
export class ApplicationRepository extends BaseRepository<Application, ApplicationPersistence> implements IApplicationRepository {
    constructor() { super(ApplicationModel, ApplicationMapper.toDomain, ApplicationMapper.toPersistence); }
}
