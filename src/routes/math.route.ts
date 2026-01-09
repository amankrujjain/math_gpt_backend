import { Router } from "express";
import { solveMath } from "../controller/math.controller";
import { dailyLimitMiddleware } from "../middlewares/dailyLimit.middleware";
import { imageUpload } from "../middlewares/imageUpload.middleware";

const router = Router();

router.post(
  "/solve",
  dailyLimitMiddleware,
  imageUpload.single("image"),
  solveMath
);

export default router;
