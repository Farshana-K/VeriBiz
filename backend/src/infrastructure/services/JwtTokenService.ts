import jwt from 'jsonwebtoken';
import { ITokenService } from '../../application/interfaces/services/ITokenService';
export class JwtTokenService implements ITokenService { constructor(private readonly _secret: string) {} sign(id: string): string { return jwt.sign({ sub: id }, this._secret, { expiresIn: '15m', algorithm: 'HS256' }); } verify(token: string): string { const payload = jwt.verify(token, this._secret, { algorithms: ['HS256'] }); if (typeof payload === 'string' || typeof payload.sub !== 'string') throw new Error('Invalid token'); return payload.sub; } }
