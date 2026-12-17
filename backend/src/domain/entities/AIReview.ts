import { AIReviewMode } from "../enums/AIReviewMode";
export class AIReview {
  constructor(
    private _id: string,
    private _applicationId: string,
    private _mode: AIReviewMode,
    private _summary: string,
    private _findings: string[],
    private _verified: boolean,
  ) {}
  public get id(): string {
    return this._id;
  }
  public get applicationId(): string {
    return this._applicationId;
  }
  public set applicationId(value: string) {
    this._applicationId = value;
  }
  public get mode(): AIReviewMode {
    return this._mode;
  }
  public set mode(value: AIReviewMode) {
    this._mode = value;
  }
  public get summary(): string {
    return this._summary;
  }
  public set summary(value: string) {
    this._summary = value;
  }
  public get findings(): string[] {
    return this._findings;
  }
  public set findings(value: string[]) {
    this._findings = value;
  }
  public get verified(): boolean {
    return this._verified;
  }
  public set verified(value: boolean) {
    this._verified = value;
  }
}
