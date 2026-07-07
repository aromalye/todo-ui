import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { setApiKey as setClientApiKey } from "../api/client";
import { usersApi } from "../api/users";
import type { RegisterInput, User } from "../api/types";

const STORAGE_KEY = "todo-console:api-key";

interface AuthContextValue {
  user: User | null;
  apiKey: string | null;
  /** True while we're validating a persisted key on first load. */
  isInitializing: boolean;
  loginWithApiKey: (key: string) => Promise<void>;
  register: (input: RegisterInput) => Promise<string>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [apiKey, setApiKeyState] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const applyKey = useCallback((key: string | null) => {
    setApiKeyState(key);
    setClientApiKey(key);
    if (key) {
      localStorage.setItem(STORAGE_KEY, key);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const loginWithApiKey = useCallback(
    async (key: string) => {
      applyKey(key);
      try {
        const me = await usersApi.me();
        setUser(me);
      } catch (err) {
        applyKey(null);
        setUser(null);
        throw err;
      }
    },
    [applyKey]
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      const created = await usersApi.register(input);
      applyKey(created.api_key);
      setUser(created);
      return created.api_key;
    },
    [applyKey]
  );

  const logout = useCallback(() => {
    applyKey(null);
    setUser(null);
  }, [applyKey]);

  // On first mount, try to restore a session from a previously-saved key.
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      setIsInitializing(false);
      return;
    }
    loginWithApiKey(saved).finally(() => setIsInitializing(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, apiKey, isInitializing, loginWithApiKey, register, logout }),
    [user, apiKey, isInitializing, loginWithApiKey, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
