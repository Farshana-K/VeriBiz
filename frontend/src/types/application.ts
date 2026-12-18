export type ApplicationStatus = 'DRAFT' | 'SUBMITTED' | 'AI_REVIEWED' | 'APPROVED' | 'REJECTED';
export interface BusinessInput { businessName: string; registrationNumber: string; registrationExpiryDate: string; ownerName: string; contactEmail: string; }
export interface Application extends BusinessInput { id: string; status: ApplicationStatus; documentName?: string; createdAt?: string; decisionReason?: string; }
export interface AIReview { mode: 'REAL' | 'MOCK'; summary: string; findings: { field: string; result: string; explanation?: string }[]; }
export interface ApplicationDetail extends Application { aiReview?: AIReview; }
export interface DraftResult { applicationId: string; resumeToken?: string; }
export interface ResumeResult { application: Application; }

export interface ApplicationListQuery { page: number; limit: number; status?: string; }
export interface Pagination { currentPage: number; limit: number; totalCount: number; totalPages: number; }
export interface ApplicationListResult { applications: Application[]; pagination: Pagination; }
