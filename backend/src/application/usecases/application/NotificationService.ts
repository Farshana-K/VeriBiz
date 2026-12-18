import { INotificationService } from '@/application/interfaces/services/INotificationService';
import { IEmailService } from '@/application/interfaces/services/IEmailService';
import { Application } from '@/domain/entities/Application';
export class NotificationService implements INotificationService {
    constructor(private _emailService: IEmailService) {}
    async draft(application: Application, token: string): Promise<void> { await this._emailService.send(application.getContactEmail(), 'VeriBiz: resume your draft', `Continue your application: ${process.env.FRONTEND_URL}/resume/${token}\nLink expires in 7 days. Do not share it.`); }
    async otp(email: string, code: string): Promise<void> { await this._emailService.send(email, 'VeriBiz: recovery code', `Your recovery code is ${code}. It expires in 10 minutes.`); }
    async submitted(application: Application): Promise<void> { await this._emailService.send(application.getContactEmail(), 'VeriBiz: application received', `Your application ${application.getId()} was submitted. A human reviewer will make the final decision.`); }
    async decision(application: Application): Promise<void> { await this._emailService.send(application.getContactEmail(), 'VeriBiz: final decision', `Application ${application.getId()}: ${application.getStatus()}.\n${application.getDecisionReason() ?? ''}`); }
}
