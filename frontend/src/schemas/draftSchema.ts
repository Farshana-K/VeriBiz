import { z } from 'zod';
export const recoverySchema = z.object({ email: z.string().email() });
export const otpSchema = recoverySchema.extend({ otp: z.string().regex(/^\d{6}$/) });
