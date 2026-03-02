import axiosInstance from "./axiosInstance";
import { logger } from "../shared/utils";

declare module "axios" {
  interface InternalAxiosRequestConfig {
    metadata?: {
      startTime: Date;
    };
  }
}

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.metadata = { startTime: new Date() };

    logger.log("Request:", config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    logger.error("Request error:", error);
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => {
    const endTime = new Date();
    const duration =
      endTime.getTime() - (response.config.metadata?.startTime?.getTime() || 0);

    logger.log(
      `Response: ${response.status} ${response.config.url} (${duration}ms)`,
    );
    return response;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 404:
          logger.error("Resource not found:", error.config.url);
          break;
        case 500:
          logger.error("Server error:", data.message);
          break;
        default:
          logger.error("API Error:", data.message || error.message);
      }
    } else if (error.request) {
      logger.error("Network error:", error.message);
    } else {
      logger.error("Request setup error:", error.message);
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
