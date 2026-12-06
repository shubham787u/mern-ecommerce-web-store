import { z } from "zod";
import { emailSchema, passwordSchema } from "./common.schema.js";

export const otpSchema = z.coerce
  .string()
  .trim()
  .regex(/^\d{6}$/, "OTP must be exactly 6 digits.");

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const verifyOtpSchema = z.object({
  email: emailSchema,
  otp: otpSchema,
});


export const resetPasswordSchema = z
  .object({
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().trim().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .transform(({ confirmPassword, ...data }) => data);
