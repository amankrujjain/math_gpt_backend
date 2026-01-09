import { Request, Response } from "express";
import { isMathQuery } from "../services/mathValidation.service";
import {
  solveMathText,
  solveMathImage,
} from "../services/mathSolver.service";
import { isLikelyMathImage } from "../services/imageValidation.service";

export async function solveMath(req: Request, res: Response) {
  try {
    const query = req.body.query;
    const file = req.file;

    // IMAGE MODE
    if (file) {
      if (!isLikelyMathImage(query)) {
        return res.json({
          answer: "This assistant only solves mathematics problems.",
        });
      }

      const imageBase64 = file.buffer.toString("base64");

      const result = await solveMathImage(imageBase64, query);

      return res.json(result);
    }

    // TEXT MODE
    if (!query || typeof query !== "string") {
      return res.status(400).json({ error: "Invalid query" });
    }

    if (!isMathQuery(query)) {
      return res.json({
        answer: "This assistant only solves mathematics problems.",
      });
    }

    const result = await solveMathText(query);

    res.json(result);
  } catch (error: any) {
    console.error(error);

    res.status(500).json({
      error: "Failed to solve the problem.",
    });
  }
}
