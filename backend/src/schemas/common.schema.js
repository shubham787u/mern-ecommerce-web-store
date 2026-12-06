import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address.")
  .toLowerCase();

export const passwordSchema = z
  .string()
  .trim()
  .superRefine((val, ctx) => {
    let message = null;

    if (val.length < 8) {
      message = "Password must be at least 8 characters long.";
    } else if (val.length > 20) {
      message = "Password cannot exceed 20 characters.";
    } else if (!/[a-z]/.test(val)) {
      message = "Password must contain a lowercase letter.";
    } else if (!/[A-Z]/.test(val)) {
      message = "Password must contain an uppercase letter.";
    } else if (!/\d/.test(val)) {
      message = "Password must contain a number.";
    } else if (!/[^A-Za-z0-9]/.test(val)) {
      message = "Password must contain a special character.";
    }

    if (message) {
      ctx.addIssue({ code: "custom", message });
    }
  });

export const roleSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(
    z.enum(["admin", "user"], {
      error: "Role must be either 'admin' or 'user'.",
    }),
  );