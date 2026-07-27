import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import toast from "react-hot-toast";
import authService from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("hiraya_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("hiraya_token");
    if (!token) {
      setLoading(false);
      return;
    }
    authService
      .me()
      .then((data) => {
        setUser(data);
        localStorage.setItem("hiraya_user", JSON.stringify(data));
      })
      .catch(() => {
        localStorage.removeItem("hiraya_token");
        localStorage.removeItem("hiraya_user");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  // Backend only returns { access_token, token_type } on login — no user
  // object — so we fetch the profile separately from /auth/me right after.
  const establishSession = useCallback(async (credentials) => {
    const { access_token } = await authService.login(credentials);
    localStorage.setItem("hiraya_token", access_token);
    const profile = await authService.me();
    localStorage.setItem("hiraya_user", JSON.stringify(profile));
    setUser(profile);
    return profile;
  }, []);

  const login = useCallback(
    async (credentials) => {
      const profile = await establishSession(credentials);
      toast.success(`Welcome back, ${profile?.first_name || "guest"}.`);
      return profile;
    },
    [establishSession]
  );

  // Used after a successful password reset — the backend already issues a
  // fresh access_token in that response, so this just stores it and fetches
  // the profile, without calling /auth/login again with the new password.
  const loginWithToken = useCallback(async (accessToken) => {
    localStorage.setItem("hiraya_token", accessToken);
    const profile = await authService.me();
    localStorage.setItem("hiraya_user", JSON.stringify(profile));
    setUser(profile);
    return profile;
  }, []);

  // There's no admin self-registration or auto-login-after-register on the
  // backend, so we create the guest account, then log in with the same
  // credentials to get a token.
  const register = useCallback(
    async (payload) => {
      await authService.registerGuest(payload);
      const profile = await establishSession({ email: payload.email, password: payload.password });
      toast.success("Account created. Welcome to Hiraya.");
      return profile;
    },
    [establishSession]
  );

  const logout = useCallback(() => {
    localStorage.removeItem("hiraya_token");
    localStorage.removeItem("hiraya_user");
    setUser(null);
    toast("You've been signed out.", { icon: "👋" });
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === "admin",
      login,
      register,
      logout,
      loginWithToken,
      setUser,
    }),
    [user, loading, login, register, logout, loginWithToken]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
