import { Reviewer } from "../entities/Reviewer";
import { IBaseRepository } from "./IBaseRepository";
export interface IReviewerRepository extends IBaseRepository<Reviewer> {
  findByEmail(email: string): Promise<Reviewer | null>;
}
