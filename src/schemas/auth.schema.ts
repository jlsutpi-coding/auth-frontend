import z from "zod";
import { usernameSchema } from "./shared.schema";

export const userRoleSchema = z.enum(["ADMIN", "USER"]);
export type UserRole = z.infer<typeof userRoleSchema>;

export const authUserSchema = z.object({
  id: z.string(),
  username: usernameSchema,
  email: z.email().optional(),
  role: z.enum(["ADMIN", "USER"]),
  displayName: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Register payload
export const registerPayloadSchema = z
  .object({
    username: usernameSchema,
    email: z.string().trim().toLowerCase().pipe(z.email("Invalid email.")),
    displayName: z
      .string()
      .trim()
      .min(4, "Display name must be at least 4 characters.")
      .max(50, "Display name must be 50 characters or less.")
      .optional(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(100, "Password must be at most 100 characters."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.confirmPassword === data.password, {
    message: "Password and confirmPassword do not match.",
    path: ["confirmPassword"],
  });

// Login payload
export const loginPayloadSchema = z.object({
  identifier: z.string(),
  password: z.string(),
});

// Auth Context Type
export type AuthContextType = {
  user: AuthUser | null;
  login: (userData: AuthUser) => void;
  logout: () => void;
  hasPermission: (permission: string, role: UserRole) => boolean;
};

export type AuthUser = z.infer<typeof authUserSchema>;
export type LoginPayload = z.infer<typeof loginPayloadSchema>;
export type RegisterPayload = z.infer<typeof registerPayloadSchema>;
