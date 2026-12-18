import { ISaveDraftUseCase } from '@/application/interfaces/application/ISaveDraftUseCase';
import { SaveDraftInputDTO, SaveDraftOutputDTO } from '@/application/dtos/application/SaveDraftDTO';
import { AppError } from '@/shared/errors/AppError';
import { HttpStatus } from '@/shared/constants/HttpStatus';
import { ResponseMessages } from '@/shared/constants/ResponseMessages';
import { IDraftAccessService } from '@/application/interfaces/services/IDraftAccessService';
import { INotificationService } from '@/application/interfaces/services/INotificationService';
import { IApplicationWriter } from '@/application/interfaces/services/IApplicationWriter';
export class SaveDraftUseCase implements ISaveDraftUseCase {
    constructor(private _writer: IApplicationWriter, private _draftAccess: IDraftAccessService, private _notification: INotificationService) {}
    async execute(input: SaveDraftInputDTO): Promise<SaveDraftOutputDTO> {
        const application = await this._writer.save(input, false);
        const token = input.token ?? await this._draftAccess.issue(application);
        await this._notification.draft(application, token).catch(() => console.error('Draft email delivery failed'));
        return { applicationId: application.getId(), resumeToken: token };
    }
}
