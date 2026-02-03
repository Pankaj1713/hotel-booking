import axios from "axios";
import { logout } from "@/store/slices/authSlice";
import store from "@/store/store";
import { toast } from "sonner";
import { deleteCookie } from "cookies-next";

const unauthorizedCodes = [401];

export const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// Create Axios Instance
const AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
  headers: {
    "ngrok-skip-browser-warning": "skip-browser-warning",
  },
});

AxiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = store.getState()?.auth?.token;
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

AxiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;

    if (response) {
      const { status, data } = response;

      if (unauthorizedCodes.includes(status)) {
        toast.error(data?.message || "Unauthorized");
        deleteCookie("userToken", { path: "/" });
        store.dispatch(logout());
        if (typeof window !== "undefined") {
          window.location.href = "/";
        }
        return;
      }

      toast.error(error.response.data.message || "Server error occurred");
    } else {
      toast.error("Network error. Please try again.");
    }

    return Promise.reject(error);
  }
);

export default AxiosInstance;
