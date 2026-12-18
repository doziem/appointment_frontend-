import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  api,
  getStoredUser,
  getToken,
  setStoredUser,
  setToken,
} from "../lib/api.js";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    getToken() ? getStoredUser() : null,
  );
  const [loading] = useState(false);

  useEffect(() => {
    const expired = () => {
      setToken(null);
      setStoredUser(null);
      setUser(null);
    };
    window.addEventListener("auth:expired", expired);
    return () => window.removeEventListener("auth:expired", expired);
  }, []);

  const finish = useCallback((r) => {
    setToken(r.token);
    setStoredUser(r.user);
    setUser(r.user);
    return r.user;
  }, []);

  const login = useCallback(
    async (email, password) =>
      finish(
        await api("/auth/login", { method: "POST", body: { email, password } }),
      ),
    [finish],
  );

  const register = useCallback(
    async (data) =>
      finish(await api("/auth/register", { method: "POST", body: data })),
    [finish],
  );
  const logout = useCallback(() => {
    setToken(null);
    setStoredUser(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, register, logout }),
    [user, loading, login, register, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
