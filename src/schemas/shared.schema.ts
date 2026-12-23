import z from "zod";

export const usernameSchema = z
  .string()
  .trim()
  .min(4, "Username must be at least 4 characters.")
  .max(50, "Username must be at most 50 characters.")
  .toLowerCase()
  .regex(
    /^[a-zA-Z0-9_]+$/,
    "Username can only contain letters, numbers, and underscores.",
  );
