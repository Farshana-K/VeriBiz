export interface ITokenService { sign(reviewerId: string): string; verify(token: string): string; }
