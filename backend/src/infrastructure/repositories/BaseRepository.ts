import { Model } from 'mongoose';
import { IBaseRepository } from '../../domain/repositories/IBaseRepository';
export class BaseRepository<T, P extends object> implements IBaseRepository<T> {
    constructor(protected readonly _model: Model<P>, private readonly _toDomain: (id: string, data: P) => T, private readonly _toPersistence: (entity: T) => P) {}
    async create(entity: T): Promise<T> { const doc = await this._model.create(this._toPersistence(entity)); return this._toDomain(String(doc._id), doc.toObject() as P); }
    async findById(id: string): Promise<T | null> { const doc = await this._model.findById(id); return doc ? this._toDomain(String(doc._id), doc.toObject() as P) : null; }
    async findAll(): Promise<T[]> { const docs = await this._model.find(); return docs.map(doc => this._toDomain(String(doc._id), doc.toObject() as P)); }
    async update(id: string, entity: T): Promise<T | null> { const doc = await this._model.findByIdAndUpdate(id, { $set: this._toPersistence(entity) }, { new: true, runValidators: true }); return doc ? this._toDomain(String(doc._id), doc.toObject() as P) : null; }
    async delete(id: string): Promise<boolean> { return (await this._model.deleteOne({ _id: id })).deletedCount === 1; }
}
