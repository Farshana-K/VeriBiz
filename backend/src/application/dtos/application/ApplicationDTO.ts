import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { AIReviewMode } from "@/domain/enums/AIReviewMode";
export interface UploadedDocumentDTO {
  name: string;
  mimeType: string;
  content: Buffer;
}
export interface BusinessInputDTO {
  businessName: string;
  registrationNumber: string;
  registrationExpiryDate: string;
  ownerName: string;
  contactEmail: string;
  document?: UploadedDocumentDTO;
  token?: string;
}
export interface ApplicationOutputDTO {
  id: string;
  businessName: string;
  registrationNumber: string;
  registrationExpiryDate: string;
  ownerName: string;
  contactEmail: string;
  documentName: string;
  status: ApplicationStatus;
  createdAt?: string;
  decisionReason?: string;
}
export interface AIReviewOutputDTO {
  mode: AIReviewMode;
  summary: string;
  findings: { field: string; result: string; explanation: string }[];
  verified: boolean;
}
export interface ApplicationDetailDTO extends ApplicationOutputDTO {
  aiReview?: AIReviewOutputDTO;
}
