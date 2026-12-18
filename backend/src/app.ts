import { sendError } from "@/shared/responses/ApiResponse";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { errorHandler } from "@/presentation/middlewares/errorHandler";
import router from "@/presentation/routes";
import { ApiRoutes } from "@/shared/constants/ApiRoutes";
export const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json({ limit: "32kb" }));
app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  const origin = req.get("Origin");
  if (
    !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
    origin &&
    origin !== process.env.FRONTEND_URL
  ) {
    sendError(res, HttpStatus.UNAUTHORIZED, ResponseMessages.UNAUTHORIZED);
    return;
  }
  next();
});
app.use(cookieParser());
app.use(ApiRoutes.BASE, router);
app.use(errorHandler);
