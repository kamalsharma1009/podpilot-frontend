import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(localStorage.getItem("accessToken") || null);
  const [refreshToken, setRefreshToken] = useState(localStorage.getItem("refreshToken") || null);

  useEffect(() => {
    if (accessToken) localStorage.setItem("accessToken", accessToken);
    else localStorage.removeItem("accessToken");

    if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
    else localStorage.removeItem("refreshToken");
  }, [accessToken, refreshToken]);

  // Register - adjust payload to match backend expectation (name/email/password / image multipart if needed)
  async function register(payload) {
    const res = await axios.post(`${API_BASE}/auth/register/`, payload);
    // if backend returns tokens, save them. Adapt if backend only returns success
    if (res.data.access) {
      setAccessToken(res.data.access);
      setRefreshToken(res.data.refresh);
      setUser(res.data.user || null);
    }
    return res.data;
  }

  // Login
  async function login({ email, password }) {
    const res = await axios.post(`${API_BASE}/auth/login/`, { email, password });
    if (res.data.access) {
      setAccessToken(res.data.access);
      setRefreshToken(res.data.refresh);
      setUser(res.data.user || null);
    }
    return res.data;
  }

  // Google login (send id_token to backend)
  async function googleLogin(idToken) {
    const res = await axios.post(`${API_BASE}/auth/google/`, { id_token: idToken });
    if (res.data.access) {
      setAccessToken(res.data.access);
      setRefreshToken(res.data.refresh);
      setUser(res.data.user || null);
    }
    return res.data;
  }

  // Logout
  async function logout() {
    try {
      await axios.post(`${API_BASE}/auth/logout/`, { refresh: refreshToken });
    } catch (e) {
      // ignore errors on logout
    }
    setAccessToken(null);
    setRefreshToken(null);
    setUser(null);
  }

  // axios instance for authenticated requests
  const authAxios = axios.create();
  authAxios.interceptors.request.use((config) => {
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  });

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        refreshToken,
        register,
        login,
        googleLogin,
        logout,
        authAxios,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);