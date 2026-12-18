import { z } from 'zod';
import { ApplicationStatus } from '@/domain/enums/ApplicationStatus';
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => { const d = new Date(value); return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value; }, 'Invalid date');
export const draftSchema = z.object({ businessName: z.string().trim().max(200), registrationNumber: z.string().trim().max(100), registrationExpiryDate: z.union([date, z.literal('')]), ownerName: z.string().trim().max(200), contactEmail: z.string().trim().email().max(254).transform(v => v.toLowerCase()) });
export const submitSchema = draftSchema.extend({ businessName: z.string().trim().min(1).max(200), registrationNumber: z.string().trim().min(1).max(100), registrationExpiryDate: date, ownerName: z.string().trim().min(1).max(200) });
export const tokenSchema = z.string().regex(/^[a-f0-9]{64}$/);
export const idSchema = z.object({ id: z.string().regex(/^[a-f0-9]{24}$/i) });
const positiveInteger = z.string().regex(/^[1-9]\d*$/).transform(Number);
export const listSchema = z.object({
    status: z.nativeEnum(ApplicationStatus).optional(),
    page: positiveInteger.pipe(z.number().int().min(1).max(Number.MAX_SAFE_INTEGER / 100)).optional().transform(v => v ?? 1),
    limit: positiveInteger.pipe(z.number().int().min(1).max(100)).optional().transform(v => v ?? 10)
});
export const decisionSchema = z.object({ decision: z.enum([ApplicationStatus.APPROVED, ApplicationStatus.REJECTED]), reason: z.string().trim().max(2000) });
