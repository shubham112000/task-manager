import express from "express";
import cors from "cors";
import { env } from "./lib/env.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { tasksRouter } from "./modules/tasks/tasks.routes.js";
import { errorHandler } from "./middleware/error.js";

const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ data: { ok: true } }));
app.use("/api/auth", authRouter);
app.use("/api/tasks", tasksRouter);

app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`API listening on http://localhost:${env.port}`);
});
