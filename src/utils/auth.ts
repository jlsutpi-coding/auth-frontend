import type { UserRole } from "../schemas/auth.schema";

export const getHomePath = (role: UserRole) =>
  role === "ADMIN" ? "/admin" : "/dashboard";
