import { ApplicationDetailDTO } from "../application/ApplicationDTO";
export interface GetApplicationInputDTO {
  id: string;
}
export type GetApplicationOutputDTO = ApplicationDetailDTO;
