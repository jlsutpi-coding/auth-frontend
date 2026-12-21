import z from "zod";

export const userRoleSchema = z.enum(["ADMIN", "USER"]);
export type UserRole = z.infer<typeof userRoleSchema>;

export const authUserSchema = z.object({
  id: z.string(),
  username: z.string(),
  email: z.email().optional(),
  role: z.enum(["ADMIN", "USER"]),
  displayName: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});
export type AuthUser = z.infer<typeof authUserSchema>;

export const loginSchema = z.object({
  identifier: z.string(),
  password: z.string(),
});
export type LoginPayload = z.infer<typeof loginSchema>;

export type AuthContextType = {
  user: AuthUser | null;
  login: (userData: AuthUser) => void;
  logout: () => void;
  hasPermission: (permission: string, role: UserRole) => boolean;
};
