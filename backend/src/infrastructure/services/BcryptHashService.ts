import bcrypt from 'bcrypt';
import { IHashService } from '../../application/interfaces/services/IHashService';
export class BcryptHashService implements IHashService { hash(value: string): Promise<string> { return bcrypt.hash(value, 12); } compare(value: string, hash: string): Promise<boolean> { return bcrypt.compare(value, hash); } }
