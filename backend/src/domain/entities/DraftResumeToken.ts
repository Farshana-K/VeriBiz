export class DraftResumeToken {
  constructor(
    private _id: string,
    private _applicationId: string,
    private _tokenHash: string,
    private _expiresAt: Date,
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
  public get tokenHash(): string {
    return this._tokenHash;
  }
  public set tokenHash(value: string) {
    this._tokenHash = value;
  }
  public get expiresAt(): Date {
    return this._expiresAt;
  }
  public set expiresAt(value: Date) {
    this._expiresAt = value;
  }
}
