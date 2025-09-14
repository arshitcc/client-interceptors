import axios from "axios";
import { StorageTokens } from "../utils/constants";
import AuthService from "./auth.service";

const api = axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_SERVER_URL,
  withCredentials: true,
  timeout: 12000,
});

api.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem(StorageTokens.ACCESS_TOKEN);
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = await localStorage.getItem(
          StorageTokens.REFRESH_TOKEN
        );

        if (!refreshToken) {
          /**
           * localStorage.removeItem(StorageTokens.ACCESS_TOKEN);
           * localStorage.removeItem(StorageTokens.REFRESH_TOKEN);
           */
          localStorage.clear();
          window.location.href = "/login";
          return Promise.reject(error);
        }

        await AuthService.refresh(refreshToken, originalRequest);

        return api(originalRequest);
      } catch (err) {
        /**
         * localStorage.removeItem(StorageTokens.ACCESS_TOKEN);
         * localStorage.removeItem(StorageTokens.REFRESH_TOKEN);
         */
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
