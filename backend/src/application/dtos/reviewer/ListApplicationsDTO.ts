import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationOutputDTO } from "../application/ApplicationDTO";
export interface ListApplicationsInputDTO {
  page: number;
  limit: number;
  status?: ApplicationStatus;
}
export interface ListApplicationsOutputDTO {
  applications: ApplicationOutputDTO[];
  pagination: { currentPage: number; limit: number; totalCount: number; totalPages: number };
}
