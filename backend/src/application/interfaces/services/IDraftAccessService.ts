import { Application } from '@/domain/entities/Application';
export interface IDraftAccessService { resolve(token: string): Promise<Application>; issue(application: Application): Promise<string>; revoke(id: string): Promise<void>; }
