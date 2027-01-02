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
        if (active) setIsLoading(false);
      }
    };

    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        // If the page was restored from the bfcache, we need to re-check the auth status
        setUser(null);
        setIsLoading(true);
        void checkStatus();
      }
    };
    void checkStatus();
    window.addEventListener("pageshow", onPageShow);

    return () => {
      active = false;
      window.removeEventListener("pageshow", onPageShow);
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
