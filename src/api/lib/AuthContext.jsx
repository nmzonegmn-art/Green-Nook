import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { currentPath } from "@/lib/authReturnTo";
import { clearLocalSession, getLocalSession, setLocalSession } from "@/lib/localStore";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  useEffect(() => {
    setUser(getLocalSession());
    setIsLoadingAuth(false);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoadingAuth,
      authError: null,
      login: (email, fullName) => {
        const session = setLocalSession(email, fullName);
        setUser(session);
        return session;
      },
      refresh: () => {
        const session = getLocalSession();
        setUser(session);
        return session;
      },
      logout: () => {
        clearLocalSession();
        setUser(null);
        window.location.assign("/");
      },
      navigateToLogin: () => {
        const returnTo = currentPath();
        window.location.assign(`/login?returnTo=${encodeURIComponent(returnTo)}`);
      },
    }),
    [user, isLoadingAuth],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
