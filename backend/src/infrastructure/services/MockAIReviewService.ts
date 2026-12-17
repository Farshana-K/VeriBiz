import { IAIReviewService } from '../../application/interfaces/services/IAIReviewService';
import { AIReviewMode } from '../../domain/enums/AIReviewMode';
export class MockAIReviewService implements IAIReviewService { async review(_input: Parameters<IAIReviewService['review']>[0]) { return { mode: AIReviewMode.MOCK, summary: 'Simulated result; manual verification required.', findings: [], verified: false }; } }
