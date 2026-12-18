import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JwtTokenService } from '@/infrastructure/services/JwtTokenService';
import { RefreshTokenUseCase } from '@/application/usecases/reviewer/RefreshTokenUseCase';
import { LogoutUseCase } from '@/application/usecases/reviewer/LogoutUseCase';
import { IReviewerRepository } from '@/domain/repositories/IReviewerRepository';
const id = '507f1f77bcf86cd799439011';
test('refresh rotates atomically, rejects replay and logout revokes refresh', async () => {
    const tokens = new JwtTokenService('a'.repeat(64), 'b'.repeat(64));
    const old = tokens.signRefresh(id);
    let hash = tokens.hashRefresh(old);
    const repo = {
        rotateRefreshToken: async (_id: string, previous: string, next: string) => { if (hash !== previous) return false; hash = next; return true; },
        revokeRefreshToken: async (_id: string, previous: string) => { if (hash === previous) hash = ''; }
    } as unknown as IReviewerRepository;
    const refresh = new RefreshTokenUseCase(repo, tokens);
    const results = await Promise.allSettled([refresh.execute({ refreshToken: old }), refresh.execute({ refreshToken: old })]);
    const success = results.find(r => r.status === 'fulfilled');
    assert.ok(success && success.status === 'fulfilled');
    assert.equal(results.filter(r => r.status === 'fulfilled').length, 1);
    assert.notEqual(success.value.refreshToken, old);
    assert.equal(tokens.verify(success.value.accessToken), id);
    assert.throws(() => tokens.verify(old));
    await assert.rejects(refresh.execute({ refreshToken: success.value.accessToken }));
    await new LogoutUseCase(repo, tokens).execute({ refreshToken: success.value.refreshToken });
    await assert.rejects(refresh.execute({ refreshToken: success.value.refreshToken }));
});
