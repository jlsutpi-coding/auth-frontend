import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { AuthContextType, AuthUser } from "../schemas/auth.schema";
import { getAuthStatus } from "../api";

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const checkStatus = async () => {
      try {
        const res = await getAuthStatus();
        if (!res.ok) {
          return;
        }
        if (active) {
          setUser(res.data);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };
    checkStatus();
    return () => {
      active = false;
    };
  }, []);

  const login = (userData: AuthUser) => setUser(userData);

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used in an AuthProvider.");
  }
  return context;
};
