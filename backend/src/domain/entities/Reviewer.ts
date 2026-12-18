export class Reviewer {
    constructor(
        private _id: string,
        private _email: string,
        private _passwordHash: string
    ) {}
    public getId(): string { return this._id; }
    public getEmail(): string { return this._email; }
    public setEmail(value: string) { this._email = value; }
    public getPasswordHash(): string { return this._passwordHash; }
    public setPasswordHash(value: string) { this._passwordHash = value; }
}
