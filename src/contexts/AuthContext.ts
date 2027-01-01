import { createContext, useContext } from "react";
import type { AuthContextType } from "../schemas/auth.schema";

export const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthContextProvider.");
  }
  return context;
};
