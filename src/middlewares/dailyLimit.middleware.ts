import { Request, Response, NextFunction } from "express";

const DAILY_LIMIT = 5;

export function dailyLimitMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const today = new Date().toISOString().slice(0, 10);
  const ip = req.ip;

  let usage = req.cookies.math_gpt_usage
    ? JSON.parse(req.cookies.math_gpt_usage)
    : { date: today, count: 0 };

  if (usage.date !== today) {
    usage = { date: today, count: 0 };
  }

  if (usage.count >= DAILY_LIMIT) {
    return res.status(429).json({
      error: "Daily limit reached (5 requests per day).",
    });
  }

  usage.count += 1;

  res.cookie("math_gpt_usage", JSON.stringify(usage), {
    httpOnly: true,
    sameSite: "lax",
  });

  next();
}
