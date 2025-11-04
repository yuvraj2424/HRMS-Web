import { createContext, useContext, useEffect, useState, ReactNode } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  company_id: number | string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function decodeToken(token: string) {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const signOut = async () => {
    try {
      if (token) {
        await fetch(`${API_BASE_URL}/auth2/logout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");
    }
  };

  // ✅ Load token & user on mount, and check expiry
  useEffect(() => {
    const storedToken = localStorage.getItem("auth_token");
    const storedUser = localStorage.getItem("auth_user");

    if (storedToken && storedUser) {
      try {
        const decoded = decodeToken(storedToken);

        if (decoded?.exp && decoded.exp * 1000 < Date.now()) {
          console.warn("Token expired — signing out");
          signOut();
        } else {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Auth load error:", error);
        signOut();
      }
    }

    setLoading(false);
  }, []);

  // ✅ Automatically sign out when token expires (background timer)
  useEffect(() => {
    if (!token) return;

    const decoded = decodeToken(token);
    if (decoded?.exp) {
      const timeout = decoded.exp * 1000 - Date.now();

      if (timeout > 0) {
        const timer = setTimeout(() => {
          console.warn("Token expired — auto sign out");
          signOut();
        }, timeout);

        return () => clearTimeout(timer);
      } else {
        signOut();
      }
    }
  }, [token]);

  const signIn = async (email: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth2/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return { error: data.error || "Login failed" };
      }

      if (data.success) {
        const { user, token } = data.data;
        setUser(user);
        setToken(token);
        localStorage.setItem("auth_token", token);
        localStorage.setItem("auth_user", JSON.stringify(user));
        return { error: null };
      }

      return { error: data.error || "Login failed" };
    } catch (error) {
      console.error("Sign in error:", error);
      return { error: "Network error. Please try again." };
    }
  };

  const value = { user, token, loading, signIn, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
