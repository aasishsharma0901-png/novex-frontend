import { useCallback, useEffect, useMemo, useState } from "react";
import { createAdminApi, login as loginRequest } from "../lib/api";
import { AuthContext } from "./auth-context";

const KEY = "novex_admin_session";

function readSession() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (!saved?.token || !saved?.expiresAt || Date.parse(saved.expiresAt) <= Date.now()) {
      sessionStorage.removeItem(KEY);
      return null;
    }
    return saved;
  } catch {
    return null;
  }
}

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  const signOut = useCallback(() => {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      // storage unavailable: nothing to clear
    }
    setSession(null);
  }, []);

  const signIn = useCallback(async (email, password) => {
    const res = await loginRequest(email, password);
    const next = { token: res.token, expiresAt: res.expiresAt };
    try {
      sessionStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // storage unavailable: the session still works until reload
    }
    setSession(next);
  }, []);

  // Sign out automatically when the token expires
  useEffect(() => {
    if (!session) return;
    const ms = Math.min(Date.parse(session.expiresAt) - Date.now(), 2_000_000_000);
    const id = setTimeout(signOut, Math.max(ms, 0));
    return () => clearTimeout(id);
  }, [session, signOut]);

  const api = useMemo(
    () => (session ? createAdminApi(session.token, signOut) : null),
    [session, signOut]
  );

  const value = useMemo(
    () => ({ isAuthenticated: Boolean(session), api, signIn, signOut }),
    [session, api, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}