import { Document, Model } from 'mongoose';
import { IBaseRepository } from '@/domain/repositories/IBaseRepository';

export abstract class BaseRepository<T, P extends Document> implements IBaseRepository<T> {
    constructor(protected readonly _model: Model<P>) {}

    protected abstract mapToEntity(doc: P): T;
    protected abstract mapToPersistence(entity: T): Partial<P>;

    async create(entity: T): Promise<T> {
        const doc = await this._model.create(this.mapToPersistence(entity));
        return this.mapToEntity(doc);
    }

    async findById(id: string): Promise<T | null> {
        const doc = await this._model.findById(id);
        return doc ? this.mapToEntity(doc) : null;
    }

    async findAll(): Promise<T[]> {
        const docs = await this._model.find();
        return docs.map(doc => this.mapToEntity(doc));
    }

    async update(id: string, entity: T): Promise<T | null> {
        const doc = await this._model.findByIdAndUpdate(id, { $set: this.mapToPersistence(entity) }, { new: true, runValidators: true });
        return doc ? this.mapToEntity(doc) : null;
    }

    async delete(id: string): Promise<boolean> {
        const result = await this._model.deleteOne({ _id: id });
        return result.deletedCount === 1;
    }
}
