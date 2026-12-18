import { BusinessInputDTO } from '@/application/dtos/application/ApplicationDTO';
import { Application } from '@/domain/entities/Application';
export interface IApplicationWriter { save(input: BusinessInputDTO, submit: boolean): Promise<Application>; }
