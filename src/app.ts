import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import mathRoutes from "./routes/math.route";

export const app = express();
app.use(
  cors({
    origin: [process.env.FRONTEND_URL!, process.env.LOCAL_HOST_FRONTEND_URL!],
    credentials: true,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/math", mathRoutes);
