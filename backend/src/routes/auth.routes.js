import express from "express";
import {
  login,
  logout,
  register,
  forgotPassword,
  verifyOtp,
  resetPassword,
} from "../controllers/auth.controller.js";
import validate from "../middlewares/validate.js";
import registerSchema from "../schemas/register.schema.js";
import loginSchema from "../schemas/login.schema.js";
import {
  forgotPasswordSchema,
  verifyOtpSchema,
  resetPasswordSchema,
} from "../schemas/auth.schema.js";
const authRouter = express.Router();

authRouter.post("/register", validate(registerSchema), register);
authRouter.post("/login", validate(loginSchema), login);
authRouter.get("/logout", logout);
authRouter.post("/forgot-password", validate(forgotPasswordSchema), forgotPassword);
authRouter.post("/verify-otp", validate(verifyOtpSchema), verifyOtp);
authRouter.post("/reset-password", validate(resetPasswordSchema), resetPassword);

export default authRouter;