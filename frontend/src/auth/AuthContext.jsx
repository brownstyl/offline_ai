import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { adminUser } from "../data/mockData";

const AuthContext = createContext(null);
const STORAGE_KEY = "nexussms.session";
const DEMO_EMAIL = "admin@nexussms.com";
const DEMO_PASSWORD = "123456";

function readSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.name === "string" ? parsed : null;
  } catch {
    return null;
  }
}

function persistSession(session) {
  try {
    if (session) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Private browsing or blocked storage: the in-memory session still works.
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  const login = useCallback(async (email, password, remember = true) => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const normalisedEmail = email.trim().toLowerCase();
    if (normalisedEmail === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const session = { ...adminUser, email: DEMO_EMAIL };
      setUser(session);
      if (remember) persistSession(session);
      return { ok: true };
    }

    return {
      ok: false,
      message: "Invalid email or password. Use the demo credentials below.",
    };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    persistSession(null);
  }, []);

  const updateProfile = useCallback((patch) => {
    setUser((current) => {
      if (!current) return current;
      const next = { ...current, ...patch };
      persistSession(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
      updateProfile,
    }),
    [user, login, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}

export const demoCredentials = { email: DEMO_EMAIL, password: DEMO_PASSWORD };
