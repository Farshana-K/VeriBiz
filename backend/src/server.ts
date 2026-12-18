import "dotenv/config";
import { AIUsageModel } from "@/infrastructure/database/models/AIUsageModel";
import { AIReviewModel } from "@/infrastructure/database/models/AIReviewModel";
import { DraftResumeTokenModel } from "@/infrastructure/database/models/DraftResumeTokenModel";
import { EmailVerificationModel } from "@/infrastructure/database/models/EmailVerificationModel";
import { ReviewerModel } from "@/infrastructure/database/models/ReviewerModel";
import { BcryptHashService } from "@/infrastructure/services/BcryptHashService";
import { app } from "@/app";
import { connectDatabase } from "@/infrastructure/database/connection";
async function start(): Promise<void> {
  await connectDatabase();
  await Promise.all([
    AIUsageModel.init(),
    AIReviewModel.init(),
    DraftResumeTokenModel.init(),
    EmailVerificationModel.init(),
    ReviewerModel.init(),
  ]);
  const email = process.env.REVIEWER_EMAIL;
  const password = process.env.REVIEWER_PASSWORD;
  if (email && password) {
    const normalized = email.toLowerCase();
    if (!(await ReviewerModel.exists({ email: normalized })))
      await ReviewerModel.create({
        email: normalized,
        passwordHash: await new BcryptHashService().hash(password),
      });
  }
  app.listen(Number(process.env.PORT ?? 4000));
}
void start().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
