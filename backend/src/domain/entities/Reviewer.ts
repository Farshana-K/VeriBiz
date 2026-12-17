export class Reviewer {
  constructor(
    private _id: string,
    private _email: string,
    private _passwordHash: string,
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
  public get passwordHash(): string {
    return this._passwordHash;
  }
  public set passwordHash(value: string) {
    this._passwordHash = value;
  }
}
