export interface IDocumentStorageService { upload(name: string, content: Buffer, mimeType: string): Promise<string>; download(id: string): Promise<Buffer>; }
