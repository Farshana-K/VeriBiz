import { ApplicationStatus } from '@/domain/enums/ApplicationStatus';
import { Application } from '@/domain/entities/Application';
import { IBaseRepository } from '@/domain/repositories/IBaseRepository';
export interface IApplicationRepository extends IBaseRepository<Application> {
    updateIfStatus(id: string, expected: ApplicationStatus, entity: Application): Promise<Application | null>;
    findDrafts(email: string): Promise<Application[]>;
    list(status?: ApplicationStatus): Promise<Application[]>;
}
