import { AppError } from '@/shared/errors/AppError';
import { HttpStatus } from '@/shared/constants/HttpStatus';
import { ResponseMessages } from '@/shared/constants/ResponseMessages';
import { IApplicationRepository } from '@/domain/repositories/IApplicationRepository';
import { ApplicationStatus } from '@/domain/enums/ApplicationStatus';
import { ApplicationOutputMapper } from '@/application/mappers/ApplicationOutputMapper';
import { IDraftAccessService } from '@/application/interfaces/services/IDraftAccessService';
import { INotificationService } from '@/application/interfaces/services/INotificationService';
import { Application } from '@/domain/entities/Application';
import { IApplicationWriter } from '@/application/interfaces/services/IApplicationWriter';
import { IDocumentStorageService } from '@/application/interfaces/services/IDocumentStorageService';
import { BusinessInputDTO } from '@/application/dtos/application/ApplicationDTO';
export class ApplicationWriter implements IApplicationWriter {
    constructor(private _applicationRepo: IApplicationRepository, private _draftAccess: IDraftAccessService, private _storage: IDocumentStorageService) {}
    async save(input: BusinessInputDTO, submit: boolean): Promise<Application> {
        const existing = input.token ? await this._draftAccess.resolve(input.token) : null;
        if (existing && existing.getContactEmail() !== input.contactEmail) throw new AppError(ResponseMessages.EMAIL_CHANGE_FORBIDDEN, HttpStatus.BAD_REQUEST);
        const application = existing ?? new Application('', '', '', null, '', input.contactEmail, null, ApplicationStatus.DRAFT, null);
        const oldDocument = application.getDocumentId();
        if (submit && !input.document && !oldDocument) throw new AppError(ResponseMessages.DOCUMENT_REQUIRED, HttpStatus.BAD_REQUEST);
        application.setBusinessName(input.businessName); application.setRegistrationNumber(input.registrationNumber); application.setRegistrationExpiryDate(input.registrationExpiryDate ? new Date(input.registrationExpiryDate) : null); application.setOwnerName(input.ownerName);
        let uploaded: string | undefined;
        if (input.document) { uploaded = await this._storage.upload(input.document.name, input.document.content, input.document.mimeType); application.setDocumentId(uploaded); application.setDocumentName(input.document.name); }
        if (submit) application.transitionTo(ApplicationStatus.SUBMITTED);
        let saved: Application | null;
        try { saved = existing ? await this._applicationRepo.updateIfStatus(existing.getId(), ApplicationStatus.DRAFT, application) : await this._applicationRepo.create(application); } catch (error) { if (uploaded) await this._storage.delete(uploaded).catch(() => undefined); throw error; }
        if (!saved) { if (uploaded) await this._storage.delete(uploaded).catch(() => undefined); throw new AppError(ResponseMessages.INVALID_TRANSITION, HttpStatus.CONFLICT); }
        return saved;
    }
}
