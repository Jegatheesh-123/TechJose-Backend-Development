import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import { connectDb } from "./src/config/dbConfig.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import CandidateDetailsRoute from "./src/route/CandidateDetailsRoute.js";
dotenv.config();
const port = process.env.PORT || 5000;

const app = express();

app.use(helmet());
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173","http://localhost:3000"],
    credentials: true,
  })
);

// Trust proxy to get correct IPs
app.set("trust proxy", 1);

const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: "Too many requests from this IP, please try again after an hour",
});
app.use("/api/users/v1/login", limiter);

app.use("/api/candidatesDetails", CandidateDetailsRoute);
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
async function startServer() {
  try {
    await connectDb();
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start the server:", error);
  }
}


startServer();