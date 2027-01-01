import { useEffect, useState, type ReactNode } from "react";
import type { AuthUser } from "../schemas/auth.schema";
import { getAuthStatus } from "../api";
import { AuthContext } from "./AuthContext";

const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const checkStatus = async () => {
      try {
        const res = await getAuthStatus();

        if (active) {
          setUser(res.ok ? res.data : null);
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

export default AuthContextProvider;
