import { AppError } from '@/shared/errors/AppError';
import { HttpStatus } from '@/shared/constants/HttpStatus';
import { ResponseMessages } from '@/shared/constants/ResponseMessages';
import { ApplicationStatus } from '@/domain/enums/ApplicationStatus';
export class Application {
    constructor(
        private _id: string,
        private _businessName: string,
        private _registrationNumber: string,
        private _registrationExpiryDate: Date | null,
        private _ownerName: string,
        private _contactEmail: string,
        private _documentId: string | null,
        private _status: ApplicationStatus,
        private _decisionReason: string | null,
        private _documentName: string = '',
        private _createdAt?: Date
    ) {}
    public getDocumentName(): string { return this._documentName; }
    public setDocumentName(value: string): void { this._documentName = value; }
    public getCreatedAt(): Date | undefined { return this._createdAt; }
    public getId(): string { return this._id; }
    public getBusinessName(): string { return this._businessName; }
    public setBusinessName(value: string) { this._businessName = value; }
    public getRegistrationNumber(): string { return this._registrationNumber; }
    public setRegistrationNumber(value: string) { this._registrationNumber = value; }
    public getRegistrationExpiryDate(): Date | null { return this._registrationExpiryDate; }
    public setRegistrationExpiryDate(value: Date | null) { this._registrationExpiryDate = value; }
    public getOwnerName(): string { return this._ownerName; }
    public setOwnerName(value: string) { this._ownerName = value; }
    public getContactEmail(): string { return this._contactEmail; }
    public setContactEmail(value: string) { this._contactEmail = value; }
    public getDocumentId(): string | null { return this._documentId; }
    public setDocumentId(value: string | null) { this._documentId = value; }
    public getStatus(): ApplicationStatus { return this._status; }
    public getDecisionReason(): string | null { return this._decisionReason; }
    public setDecisionReason(value: string | null) { this._decisionReason = value; }
    public transitionTo(next: ApplicationStatus): void {
        const allowed: Record<ApplicationStatus, ApplicationStatus[]> = { DRAFT: [ApplicationStatus.SUBMITTED], SUBMITTED: [ApplicationStatus.AI_REVIEWED, ApplicationStatus.APPROVED, ApplicationStatus.REJECTED], AI_REVIEWED: [ApplicationStatus.APPROVED, ApplicationStatus.REJECTED], APPROVED: [], REJECTED: [] };
        if (!allowed[this._status].includes(next)) throw new AppError(ResponseMessages.INVALID_TRANSITION, HttpStatus.CONFLICT);
        this._status = next;
    }
}
