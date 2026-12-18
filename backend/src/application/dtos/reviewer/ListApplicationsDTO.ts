import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationOutputDTO } from "../application/ApplicationDTO";
export interface ListApplicationsInputDTO {
  status?: ApplicationStatus;
}
export type ListApplicationsOutputDTO = ApplicationOutputDTO[];
