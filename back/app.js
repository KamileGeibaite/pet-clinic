import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRouter from "./routes/authRoutes.js";
import petsRouter from "./routes/petsRoutes.js";
import appointmentsRouter from "./routes/appointmentRoutes.js";

const app = express();


app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);


app.use(express.json());

app.use(cookieParser());


app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "API is running",
  });
});


app.use("/api/v1/auth", authRouter);
app.use("/api/v1/pets", petsRouter);
app.use("/api/v1/appointments", appointmentsRouter);


app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const errStatus = err.status || "error";
  const errMessage = err.message || "Internal server error";

  res.status(statusCode).json({
    status: errStatus,
    message: errMessage,
  });
});

export default app;