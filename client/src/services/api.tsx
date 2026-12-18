import { useAuthStore } from "@/store/useAuthstore";
import axios from "axios";
import { toast } from "sonner";

const baseURL =
  typeof window !== "undefined"
    ? "/api/v1"
    : process.env.NEXT_PUBLIC_API_URL || "https://shidah-1.onrender.com/api/v1";

const api = axios.create({
  baseURL,
  withCredentials: true,
  ...(typeof window === "undefined" ? { adapter: "fetch" as const } : {}),
});

let refreshPromise: Promise<void> | null = null;

async function refreshSession(): Promise<void> {
  if (!refreshPromise) {
    refreshPromise = api
      .post("/auth/refresh")
      .then(() => undefined)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const message = error.response?.data?.message;
    const status = error.response?.status;

    // Handle Maintenance Mode (503 status)
    if (status === 503 && error.response?.data?.maintenance) {
      const maintenanceData = error.response.data;

      if (typeof window !== "undefined") {
        toast.error(maintenanceData.message || "🚧 Site is under maintenance", {
          duration: 5000,
          icon: "🚧",
          action: {
            label: "Refresh",
            onClick: () => window.location.reload(),
          },
        });
      }

      error.isMaintenance = true;
      error.maintenanceData = maintenanceData;

      return Promise.reject(error);
    }

    const isRefreshEndpoint = originalRequest?.url?.includes("/auth/refresh");

    // Refresh when access cookie is missing (expired cookie maxAge) or JWT expired/invalid
    if (
      !isRefreshEndpoint &&
      !originalRequest?._retry &&
      (message === "NO_TOKEN" ||
        message === "TOKEN_EXPIRED" ||
        message === "INVALID_TOKEN")
    ) {
      originalRequest._retry = true;

      try {
        await refreshSession();
        return api(originalRequest);
      } catch (refreshError) {
        const { logout } = useAuthStore.getState();
        logout();
        return Promise.reject(refreshError);
      }
    }

    // Do not show error toast for unauthenticated refresh checks
    if (isRefreshEndpoint && (status === 401 || status === 403)) {
      return Promise.reject(error);
    }

    if (
      typeof window !== "undefined" &&
      status &&
      status >= 400 &&
      status < 500 &&
      status !== 401
    ) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Something went wrong";

      if (!error.isMaintenance) {
        toast.error(errorMessage, {
          duration: 3000,
        });
      }
    }

    if (typeof window !== "undefined" && status && status >= 500) {
      const errorMessage =
        error.response?.data?.message ||
        "Server error. Please try again later.";

      if (!error.isMaintenance) {
        toast.error(errorMessage, {
          duration: 3000,
        });
      }
    }

    if (typeof window !== "undefined" && !error.response) {
      toast.error("Network error. Please check your connection.", {
        duration: 3000,
      });
    }

    return Promise.reject(error);
  }
);

export default api;