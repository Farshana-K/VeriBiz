import { SaveDraftInputDTO, SaveDraftOutputDTO } from '@/application/dtos/application/SaveDraftDTO';
export interface ISaveDraftUseCase { execute(input: SaveDraftInputDTO): Promise<SaveDraftOutputDTO>; }
