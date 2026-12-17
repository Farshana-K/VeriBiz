export class AIUsage {
  constructor(
    private _id: string,
    private _date: string,
    private _requestCount: number,
  ) {}
  public get id(): string {
    return this._id;
  }
  public get date(): string {
    return this._date;
  }
  public set date(value: string) {
    this._date = value;
  }
  public get requestCount(): number {
    return this._requestCount;
  }
  public set requestCount(value: number) {
    this._requestCount = value;
  }
}
