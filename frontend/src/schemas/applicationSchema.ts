import { z } from 'zod';
export const businessSchema = z.object({ businessName: z.string().trim().min(2), registrationNumber: z.string().trim().min(1), registrationExpiryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), ownerName: z.string().trim().min(2), contactEmail: z.string().email() });
export const draftSchema = z.object({ contactEmail: z.string().email() });
export const documentSchema = z.instanceof(File).refine(f => ['application/pdf','image/jpeg','image/png'].includes(f.type), 'Choose a PDF, JPG or PNG.').refine(f => f.size <= 10 * 1024 * 1024, 'Maximum file size is 10 MB.');
