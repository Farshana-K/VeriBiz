import { CookieOptions } from 'express';
export function cookieOptions(): CookieOptions { const production = process.env.NODE_ENV === 'production'; return { httpOnly: true, secure: production, sameSite: production ? 'none' : 'lax', path: '/' }; }
