import {
  GetDocumentInputDTO,
  GetDocumentOutputDTO,
} from "@/application/dtos/reviewer/GetDocumentDTO";
export interface IGetDocumentUseCase {
  execute(input: GetDocumentInputDTO): Promise<GetDocumentOutputDTO>;
}
