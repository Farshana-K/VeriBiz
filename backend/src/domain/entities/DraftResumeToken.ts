export class DraftResumeToken {
    constructor(
        private _id: string,
        private _applicationId: string,
        private _tokenHash: string,
        private _expiresAt: Date
    ) {}
    public getId(): string { return this._id; }
    public getApplicationId(): string { return this._applicationId; }
    public setApplicationId(value: string) { this._applicationId = value; }
    public getTokenHash(): string { return this._tokenHash; }
    public setTokenHash(value: string) { this._tokenHash = value; }
    public getExpiresAt(): Date { return this._expiresAt; }
    public setExpiresAt(value: Date) { this._expiresAt = value; }
}
