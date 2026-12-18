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
    async list(page: number, limit: number, status?: ApplicationStatus): Promise<{ applications: Application[]; totalCount: number }> {
        if (status === ApplicationStatus.DRAFT) return { applications: [], totalCount: 0 };
        const filter = status ? { status } : { status: { $ne: ApplicationStatus.DRAFT } };
        const [docs, totalCount] = await Promise.all([
            this._model.find(filter).sort({ createdAt: -1, _id: -1 }).skip((page - 1) * limit).limit(limit).exec(),
            this._model.countDocuments(filter).exec()
        ]);
        return { applications: docs.map(doc => this.mapToEntity(doc)), totalCount };
    }
    protected mapToEntity(doc: IApplication): Application {
        return ApplicationMapper.toEntity(doc);
    }

    protected mapToPersistence(entity: Application): Partial<IApplication> {
        return ApplicationMapper.toDocument(entity);
    }
}
