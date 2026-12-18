import multer from "multer";
import { Request, Response, NextFunction } from "express";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1, fields: 5, fieldSize: 4096 },
}).single("document");
export function uploadDocument(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  upload(req, res, (error) => {
    if (error) {
      next(
        new AppError(ResponseMessages.INVALID_DOCUMENT, HttpStatus.BAD_REQUEST),
      );
      return;
    }
    const file = req.file;
    if (file) {
      const b = file.buffer;
      const valid =
        (file.mimetype === "application/pdf" &&
          b.subarray(0, 5).toString() === "%PDF-") ||
        (file.mimetype === "image/jpeg" &&
          b.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) ||
        (file.mimetype === "image/png" &&
          b
            .subarray(0, 8)
            .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])));
      if (!valid) {
        next(
          new AppError(
            ResponseMessages.INVALID_DOCUMENT,
            HttpStatus.BAD_REQUEST,
          ),
        );
        return;
      }
    }
    next();
  });
}
