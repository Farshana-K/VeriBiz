import { ApplicationStatus } from "@/domain/enums/ApplicationStatus";
import { ApplicationDetailDTO } from "../application/ApplicationDTO";
export interface DecideApplicationInputDTO {
  id: string;
  decision: ApplicationStatus.APPROVED | ApplicationStatus.REJECTED;
  reason: string;
}
export type DecideApplicationOutputDTO = ApplicationDetailDTO;
