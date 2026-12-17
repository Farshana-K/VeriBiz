import { EmailVerification } from "../entities/EmailVerification";
import { IBaseRepository } from "./IBaseRepository";
export interface IEmailVerificationRepository extends IBaseRepository<EmailVerification> {}
