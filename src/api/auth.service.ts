import type { AxiosError } from "axios";
import api from "./axios";
import { StorageTokens } from "../utils/constants";

class AuthService {
  static async register(userData: FormData) {
    try {
      const res = await api.post(`/register`, userData);
      return res.data;
    } catch (error: AxiosError | ApiError | any) {
      console.log(error.response.data.message ?? "Something Went Wrong");
    }
  }

  static async login(userData: FormData) {
    try {
      const res = await api.post("/login", userData);
      if (res.data?.data?.accessToken) {
        localStorage.setItem(
          StorageTokens.ACCESS_TOKEN,
          res.data.data.accessToken
        );
      }

      if (res.data?.data?.refreshToken) {
        localStorage.setItem(
          StorageTokens.REFRESH_TOKEN,
          res.data.data.refreshToken
        );
      }

      return res.data;
    } catch (error: AxiosError | ApiError | any) {
      console.log(error.response.data.message ?? "Something Went Wrong");
    }
  }

  static async logout() {
    try {
      const res = await api.get("/logout");
      localStorage.removeItem(StorageTokens.ACCESS_TOKEN);
      localStorage.removeItem(StorageTokens.REFRESH_TOKEN);
      return res.data;
    } catch (error: AxiosError | ApiError | any) {
      console.log("Something went wrong");
      return error.response.data;
    }
  }

  static async refresh(refreshToken: String, originalRequest: any) {
    try {
      const res = await api.post(
        "/refresh",
        { refreshToken },
        { withCredentials: true }
      );

      if (res.data?.data?.accessToken) {
        localStorage.setItem(
          StorageTokens.ACCESS_TOKEN,
          res.data.data.accessToken
        );
        originalRequest.headers.Authorization = `Bearer ${res.data.data.accessToken}`;
      }

      if (res.data?.data?.refreshToken) {
        localStorage.setItem(
          StorageTokens.REFRESH_TOKEN,
          res.data.data.refreshToken
        );
      }

      return res.data;
    } catch (error: AxiosError | ApiError | any) {
      console.log(error.response.data.message ?? "Something Went Wrong");
    }
  }
}

export default AuthService;
