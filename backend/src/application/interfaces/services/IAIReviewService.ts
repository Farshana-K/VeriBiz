import { AIReviewMode } from '../../../domain/enums/AIReviewMode';
export interface IAIReviewService { review(input: { applicationId: string; fields: Record<string, string>; document: Buffer; mimeType: string }): Promise<{ mode: AIReviewMode; summary: string; findings: string[]; verified: boolean }>; }
