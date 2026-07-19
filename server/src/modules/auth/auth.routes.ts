import { Router } from "express";
import { credentialsSchema } from "../../lib/validation.js";
import { asyncHandler } from "../../lib/asyncHandler.js";
import * as authService from "./auth.service.js";

export const authRouter = Router();

authRouter.post(
  "/signup",
  asyncHandler(async (req, res) => {
    const { email, password } = credentialsSchema.parse(req.body);
    const result = await authService.signup(email, password);
    res.status(201).json({ data: result });
  })
);

authRouter.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = credentialsSchema.parse(req.body);
    const result = await authService.login(email, password);
    res.status(200).json({ data: result });
  })
);
