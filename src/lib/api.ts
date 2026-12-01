import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor to add Auth header and handle FormData
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  }

  return config;
});

// Endpoints that legitimately answer 401/400 for the caller's own credentials.
// Retrying them with a refresh token would wipe the session and bounce the user
// to /login instead of showing "invalid password".
const AUTH_ENDPOINTS = [
  "/auth/login/",
  "/auth/register/",
  "/auth/token/refresh/",
  "/auth/accept-invite/",
];

const isAuthEndpoint = (url?: string) =>
  !!url && AUTH_ENDPOINTS.some((path) => url.includes(path));

// Interceptor to handle token refresh / logout on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const refresh =
      typeof window !== "undefined" ? localStorage.getItem("refresh") : null;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint(originalRequest.url) &&
      refresh
    ) {
      originalRequest._retry = true;
      try {
        const response = await axios.post(`${API_URL}/auth/token/refresh/`, {
          refresh,
        });
        const { access, refresh: rotated } = response.data;
        localStorage.setItem("token", access);
        // ROTATE_REFRESH_TOKENS is on server-side, so keep the new one.
        if (rotated) localStorage.setItem("refresh", rotated);
        api.defaults.headers.common.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      } catch {
        localStorage.clear();
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  },
);

export default api;
