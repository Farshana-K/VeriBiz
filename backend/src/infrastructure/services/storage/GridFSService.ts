import mongoose, { mongo, Types } from 'mongoose';
import { IDocumentStorageService } from '@/application/interfaces/services/IDocumentStorageService';
export class GridFSService implements IDocumentStorageService {
    private getBucket() { if (!mongoose.connection.db) throw new Error('Database unavailable'); return new mongo.GridFSBucket(mongoose.connection.db); }
    async upload(name: string, content: Buffer, mimeType: string): Promise<string> {
        const stream = this.getBucket().openUploadStream(name, { metadata: { mimeType } });
        return new Promise((resolve, reject) => { stream.once('error', reject); stream.once('finish', () => resolve(String(stream.id))); stream.end(content); });
    }
    async download(id: string): Promise<Buffer> { const chunks: Buffer[] = []; for await (const chunk of this.getBucket().openDownloadStream(new Types.ObjectId(id))) chunks.push(Buffer.from(chunk)); return Buffer.concat(chunks); }
    async mimeType(id: string): Promise<string> { const file = await this.getBucket().find({ _id: new Types.ObjectId(id) }).next(); return String(file?.metadata?.mimeType ?? 'application/octet-stream'); }
    async delete(id: string): Promise<void> { await this.getBucket().delete(new Types.ObjectId(id)); }
}
