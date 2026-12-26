
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  loginUser,
  getProfile,
} from "../services/authApi";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  const isAuthenticated = Boolean(token);

  // Verify saved token when app starts
  useEffect(() => {
    const verifyToken = async () => {
      const savedToken = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");

      if (!savedToken) {
        setIsLoadingAuth(false);
        return;
      }

      try {
        await getProfile(savedToken);

        setToken(savedToken);
        setUser(savedUser ? JSON.parse(savedUser) : null);

      } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);

      } finally {
        setIsLoadingAuth(false);
      }
    };

    verifyToken();
  }, []);


  // Automatic logout when JWT expires
  useEffect(() => {
    if (!token) return;

    try {
      const payload = JSON.parse(
        atob(
          token.split(".")[1]
            .replace(/-/g, "+")
            .replace(/_/g, "/")
        )
      );

      const expiryTime = payload.exp * 1000;
      const remainingTime = expiryTime - Date.now();

      if (remainingTime <= 0) {
        logout();
        return;
      }

      const timer = setTimeout(() => {
        logout();
      }, remainingTime);

      return () => clearTimeout(timer);

    } catch (error) {
      logout();
    }
  }, [token]);

  // Login
  const login = async (email, password) => {
    try {
      const data = await loginUser({ email, password });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);

      return true;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Login failed"
      );
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        token,
        login,
        logout,
        isLoadingAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
