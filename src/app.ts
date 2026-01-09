import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import mathRoutes from "./routes/math.route";

export const app = express();
app.use(
  cors({
    origin: (origin, callback) => {
      const allowedOrigins = [
        process.env.FRONTEND_URL,
        process.env.LOCAL_HOST_FRONTEND_URL,
      ];

      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);


app.use(express.json());
app.use(cookieParser());

app.use("/api/math", mathRoutes);
