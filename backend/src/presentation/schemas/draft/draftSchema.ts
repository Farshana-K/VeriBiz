import { z } from 'zod';
export const recoverySchema = z.object({ email: z.string().trim().email().max(254).transform(v => v.toLowerCase()) });
export const otpSchema = recoverySchema.extend({ otp: z.string().regex(/^\d{6}$/) });
