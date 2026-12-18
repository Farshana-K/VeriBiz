import { BusinessInputDTO } from "./ApplicationDTO";
export type SaveDraftInputDTO = BusinessInputDTO;
export interface SaveDraftOutputDTO {
  applicationId: string;
  resumeToken?: string;
}
