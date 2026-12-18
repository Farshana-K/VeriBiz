export interface ITokenService {
    sign(reviewerId: string): string;
    verify(token: string): string;
    signRefresh(reviewerId: string): string;
    verifyRefresh(token: string): string;
    hashRefresh(token: string): string;
}
