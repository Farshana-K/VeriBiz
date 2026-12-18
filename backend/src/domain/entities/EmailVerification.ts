export class EmailVerification {
    constructor(
        private _id: string,
        private _email: string,
        private _otpHash: string,
        private _expiresAt: Date
    ) {}
    public getId(): string { return this._id; }
    public getEmail(): string { return this._email; }
    public setEmail(value: string) { this._email = value; }
    public getOtpHash(): string { return this._otpHash; }
    public setOtpHash(value: string) { this._otpHash = value; }
    public getExpiresAt(): Date { return this._expiresAt; }
    public setExpiresAt(value: Date) { this._expiresAt = value; }
}
