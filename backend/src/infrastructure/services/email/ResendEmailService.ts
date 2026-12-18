import { Resend } from "resend";
import { IEmailService } from "@/application/interfaces/services/IEmailService";
export class ResendEmailService implements IEmailService {
  async send(to: string, subject: string, text: string): Promise<void> {
    const key = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    if (!key || !from) throw new Error("Email service not configured");
    const { error } = await new Resend(key).emails.send({
      from,
      to,
      subject,
      text,
    });
    if (error) throw new Error("Email delivery failed");
  }
}
