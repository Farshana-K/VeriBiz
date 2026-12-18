import { ApplicationStatus } from '@/domain/enums/ApplicationStatus';
import { Application } from '@/domain/entities/Application';
import { IApplicationRepository } from '@/domain/repositories/IApplicationRepository';
import { ApplicationMapper } from '@/application/mappers/ApplicationMapper';
import { IApplication, ApplicationModel } from '@/infrastructure/database/models/ApplicationModel';
import { BaseRepository } from '@/infrastructure/repositories/BaseRepository';
export class ApplicationRepository extends BaseRepository<Application, IApplication> implements IApplicationRepository {
    constructor() { super(ApplicationModel); }
    async updateIfStatus(id: string, expected: ApplicationStatus, entity: Application): Promise<Application | null> {
        const doc = await this._model.findOneAndUpdate({ _id: id, status: expected }, { $set: this.mapToPersistence(entity) }, { new: true, runValidators: true });
        return doc ? this.mapToEntity(doc) : null;
    }
    async findDrafts(email: string): Promise<Application[]> {
        return (await this._model.find({ contactEmail: email, status: ApplicationStatus.DRAFT }).sort({ createdAt: -1 }).limit(20)).map(doc => this.mapToEntity(doc));
    }
    async list(status?: ApplicationStatus): Promise<Application[]> {
        return (await this._model.find(status ? { status } : { status: { $ne: ApplicationStatus.DRAFT } }).sort({ createdAt: -1 }).limit(200)).map(doc => this.mapToEntity(doc));
    }
    protected mapToEntity(doc: IApplication): Application {
        return ApplicationMapper.toEntity(doc);
    }

    protected mapToPersistence(entity: Application): Partial<IApplication> {
        return ApplicationMapper.toDocument(entity);
    }
}
