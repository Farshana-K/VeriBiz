import jwt from 'jsonwebtoken';
import { createHash, randomUUID } from 'node:crypto';
import { ITokenService } from '@/application/interfaces/services/ITokenService';
export class JwtTokenService implements ITokenService {
    constructor(private readonly _secret: string, private readonly _refreshSecret: string) {}
    sign(id: string): string { return jwt.sign({ sub: id, type: 'access' }, this._secret, { expiresIn: '15m', algorithm: 'HS256' }); }
    verify(token: string): string { return this.verifyType(token, this._secret, 'access'); }
    signRefresh(id: string): string { return jwt.sign({ sub: id, type: 'refresh' }, this._refreshSecret, { expiresIn: '7d', algorithm: 'HS256', jwtid: randomUUID() }); }
    verifyRefresh(token: string): string { return this.verifyType(token, this._refreshSecret, 'refresh'); }
    hashRefresh(token: string): string { return createHash('sha256').update(token).digest('hex'); }
    private verifyType(token: string, secret: string, type: string): string {
        const payload = jwt.verify(token, secret, { algorithms: ['HS256'] });
        if (typeof payload === 'string' || payload.type !== type || typeof payload.sub !== 'string' || !/^[a-f0-9]{24}$/i.test(payload.sub)) throw new Error('Invalid token');
        return payload.sub;
    }
}
