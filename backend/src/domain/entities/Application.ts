import { ApplicationStatus } from "../enums/ApplicationStatus";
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
  ) {}
  public get id(): string {
    return this._id;
  }
  public get businessName(): string {
    return this._businessName;
  }
  public set businessName(value: string) {
    this._businessName = value;
  }
  public get registrationNumber(): string {
    return this._registrationNumber;
  }
  public set registrationNumber(value: string) {
    this._registrationNumber = value;
  }
  public get registrationExpiryDate(): Date | null {
    return this._registrationExpiryDate;
  }
  public set registrationExpiryDate(value: Date | null) {
    this._registrationExpiryDate = value;
  }
  public get ownerName(): string {
    return this._ownerName;
  }
  public set ownerName(value: string) {
    this._ownerName = value;
  }
  public get contactEmail(): string {
    return this._contactEmail;
  }
  public set contactEmail(value: string) {
    this._contactEmail = value;
  }
  public get documentId(): string | null {
    return this._documentId;
  }
  public set documentId(value: string | null) {
    this._documentId = value;
  }
  public get status(): ApplicationStatus {
    return this._status;
  }
  public get decisionReason(): string | null {
    return this._decisionReason;
  }
  public set decisionReason(value: string | null) {
    this._decisionReason = value;
  }
  public transitionTo(next: ApplicationStatus): void {
    const allowed: Record<ApplicationStatus, ApplicationStatus[]> = {
      DRAFT: [ApplicationStatus.SUBMITTED],
      SUBMITTED: [
        ApplicationStatus.AI_REVIEWED,
        ApplicationStatus.APPROVED,
        ApplicationStatus.REJECTED,
      ],
      AI_REVIEWED: [ApplicationStatus.APPROVED, ApplicationStatus.REJECTED],
      APPROVED: [],
      REJECTED: [],
    };
    if (!allowed[this._status].includes(next))
      throw new Error("Invalid application status transition");
    this._status = next;
  }
}
