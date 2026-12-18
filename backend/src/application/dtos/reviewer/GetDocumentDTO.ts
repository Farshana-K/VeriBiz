export interface GetDocumentInputDTO {
  id: string;
}
export interface GetDocumentOutputDTO {
  content: Buffer;
  mimeType: string;
  name: string;
}
