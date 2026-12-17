export class EmailVerification {
  constructor(
    private _id: string,
    private _email: string,
    private _otpHash: string,
    private _expiresAt: Date,
  ) {}
  public get id(): string {
    return this._id;
  }
  public get email(): string {
    return this._email;
  }
  public set email(value: string) {
    this._email = value;
  }
  public get otpHash(): string {
    return this._otpHash;
  }
  public set otpHash(value: string) {
    this._otpHash = value;
  }
  public get expiresAt(): Date {
    return this._expiresAt;
  }
  public set expiresAt(value: Date) {
    this._expiresAt = value;
  }
}
