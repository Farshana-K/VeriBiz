import { AIReviewMode } from '@/domain/enums/AIReviewMode';
export class AIReview {
    constructor(
        private _id: string,
        private _applicationId: string,
        private _mode: AIReviewMode,
        private _summary: string,
        private _findings: { field: string; result: string; explanation: string }[],
        private _verified: boolean
    ) {}
    public getId(): string { return this._id; }
    public getApplicationId(): string { return this._applicationId; }
    public setApplicationId(value: string) { this._applicationId = value; }
    public getMode(): AIReviewMode { return this._mode; }
    public setMode(value: AIReviewMode) { this._mode = value; }
    public getSummary(): string { return this._summary; }
    public setSummary(value: string) { this._summary = value; }
    public getFindings(): { field: string; result: string; explanation: string }[] { return this._findings; }
    public setFindings(value: { field: string; result: string; explanation: string }[]) { this._findings = value; }
    public getVerified(): boolean { return this._verified; }
    public setVerified(value: boolean) { this._verified = value; }
}
