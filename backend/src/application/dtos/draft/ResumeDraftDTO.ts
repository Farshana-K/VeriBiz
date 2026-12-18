import { ApplicationOutputDTO } from "../application/ApplicationDTO";
export interface ResumeDraftInputDTO {
  token: string;
}
export interface ResumeDraftOutputDTO {
  application: ApplicationOutputDTO;
}
