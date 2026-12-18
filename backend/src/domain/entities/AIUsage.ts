export class AIUsage {
    constructor(
        private _id: string,
        private _date: string,
        private _requestCount: number
    ) {}
    public getId(): string { return this._id; }
    public getDate(): string { return this._date; }
    public setDate(value: string) { this._date = value; }
    public getRequestCount(): number { return this._requestCount; }
    public setRequestCount(value: number) { this._requestCount = value; }
}
