import { Request, Response, NextFunction } from "express";
import { AppError } from "@/shared/errors/AppError";
import { HttpStatus } from "@/shared/constants/HttpStatus";
import { ResponseMessages } from "@/shared/constants/ResponseMessages";
export function rateLimit(max: number, windowMs: number) {
  const entries = new Map<string, { count: number; expires: number }>();
  return (req: Request, _res: Response, next: NextFunction): void => {
    const now = Date.now();
    for (const [key, value] of entries)
      if (value.expires <= now) entries.delete(key);
    const key = req.ip ?? "unknown";
    const entry = entries.get(key) ?? { count: 0, expires: now + windowMs };
    if (entry.count >= max || (entries.size >= 10000 && !entries.has(key))) {
      next(
        new AppError(ResponseMessages.RATE_LIMIT, HttpStatus.TOO_MANY_REQUESTS),
      );
      return;
    }
    entry.count++;
    entries.set(key, entry);
    next();
  };
}
