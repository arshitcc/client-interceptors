import type { AxiosError } from "axios";
import api from "./axios";

class AccountService {
  static async getCurrentUserAccount() {
    try {
      const res = await api.get("/account");
      return res.data;
    } catch (error: AxiosError | ApiError | any) {
      console.log("Something went wrong");
      return error.response.data;
    }
  }
}

export default AccountService;
