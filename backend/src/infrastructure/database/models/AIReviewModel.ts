import { AIReviewMode } from "../../../domain/enums/AIReviewMode";
import { Schema, model } from "mongoose";
import { AIReviewPersistence } from "../../../application/mappers/AIReviewMapper";
const schema = new Schema<AIReviewPersistence>(
  {
    applicationId: { type: String, required: true },
    mode: { type: String, required: true, enum: Object.values(AIReviewMode) },
    summary: { type: String, required: true },
    findings: { type: [String], required: true },
    verified: { type: Boolean, required: true },
  },
  { timestamps: true },
);
export const AIReviewModel = model<AIReviewPersistence>("AIReview", schema);
