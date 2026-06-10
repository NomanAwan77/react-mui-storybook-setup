import axios, {
  AxiosHeaders,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import toastHelper from "../utills/toastifyHelper";
import { clearAuthToken, getAuthToken } from "./auth/token";

const API_BASE = "https://mutts-dev.aristapetcare.com/api";

export type ApiRequestConfig = AxiosRequestConfig & {
  skipErrorToast?: boolean;
};

type ApiErrorData = {
  message?: string;
  errors?: Record<string, string | string[]>;
};

// Create axios instance
const http: AxiosInstance = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  timeout: 30000, // 30 seconds timeout
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
http.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAuthToken();

    if (token) {
      config.headers = config.headers ?? new AxiosHeaders();
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    // Add request timestamp for debugging
    (
      config as InternalAxiosRequestConfig & { metadata: { startTime: Date } }
    ).metadata = {
      startTime: new Date(),
    };

    // Log request in development
    if (import.meta.env.DEV) {
      console.log(
        `API Request: ${config.method?.toUpperCase()} ${config.url}`,
        {
          data: config.data,
          params: config.params,
        }
      );
    }

    return config;
  },
  (error: AxiosError) => {
    console.error("Request Error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor
http.interceptors.response.use(
  (response: AxiosResponse) => {
    // Calculate request duration
    const metadata = (
      response.config as AxiosRequestConfig & { metadata?: { startTime: Date } }
    ).metadata;
    const duration =
      metadata ? new Date().getTime() - metadata.startTime.getTime() : 0;

    // Log response in development
    if (import.meta.env.DEV) {
      console.log(
        `API Response: ${response.config.method?.toUpperCase()} ${response.config.url
        }`,
        {
          status: response.status,
          duration: `${duration}ms`,
          data: response.data,
        }
      );
    }

    return response;
  },
  (error: AxiosError) => {
    // Calculate request duration
    const metadata = (
      error.config as AxiosRequestConfig & { metadata?: { startTime: Date } }
    )?.metadata;
    const duration =
      metadata ? new Date().getTime() - metadata.startTime.getTime() : 0;
    const skipErrorToast = (error.config as ApiRequestConfig | undefined)
      ?.skipErrorToast;

    // Log error in development
    if (import.meta.env.DEV) {
      console.error(
        `API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url
        }`,
        {
          status: error.response?.status,
          duration: `${duration}ms`,
          error: error.response?.data || error.message,
        }
      );
    }

    if (skipErrorToast) {
      return Promise.reject(error);
    }

    // Handle different error types
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      const data = error.response.data as ApiErrorData;

      switch (status) {
        case 401:
          clearAuthToken();
          toastHelper.error("Session expired. Please login again.");
          // window.location.href = "/login";
          break;
        case 403:
          toastHelper.error(
            "Access denied. You don't have permission to perform this action."
          );
          break;
        case 404:
          toastHelper.error("Resource not found.");
          break;
        case 422:
          // Validation errors
          if (data?.errors) {
            const errorMessages = Object.values(data.errors).flat();
            toastHelper.error(errorMessages.join(", "));
          } else {
            toastHelper.error(data?.message || "Validation failed.");
          }
          break;
        case 500:
          toastHelper.error("Internal server error. Please try again later.");
          break;
        default:
          toastHelper.error(
            data?.message || `Request failed with status ${status}`
          );
      }
    } else if (error.request) {
      // Network error
      toastHelper.error("Network error. Please check your connection.");
    } else {
      // Other error
      toastHelper.error("An unexpected error occurred.");
    }

    return Promise.reject(error);
  }
);

// Generic API methods
export const api = {
  // GET request
  get: <T = unknown>(url: string, config?: ApiRequestConfig): Promise<T> => {
    return http.get(url, config).then((response) => response.data);
  },

  // POST request
  post: <T = unknown>(
    url: string,
    data?: unknown,
    config?: ApiRequestConfig
  ): Promise<T> => {
    return http.post(url, data, config).then((response) => response.data);
  },

  // PUT request
  put: <T = unknown>(
    url: string,
    data?: unknown,
    config?: ApiRequestConfig
  ): Promise<T> => {
    return http.put(url, data, config).then((response) => response.data);
  },

  // PATCH request
  patch: <T = unknown>(
    url: string,
    data?: unknown,
    config?: ApiRequestConfig
  ): Promise<T> => {
    return http.patch(url, data, config).then((response) => response.data);
  },

  // DELETE request
  delete: <T = unknown>(url: string, config?: ApiRequestConfig): Promise<T> => {
    return http.delete(url, config).then((response) => response.data);
  },

  // Upload file
  upload: <T = unknown>(
    url: string,
    formData: FormData,
    config?: ApiRequestConfig
  ): Promise<T> => {
    return http
      .post(url, formData, {
        ...config,
        headers: {
          ...config?.headers,
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => response.data);
  },

  // Download file
  download: (
    url: string,
    filename?: string,
    config?: ApiRequestConfig
  ): Promise<void> => {
    return http
      .get(url, {
        ...config,
        responseType: "blob",
      })
      .then((response) => {
        const blob = new Blob([response.data]);
        const downloadUrl = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = filename || "download";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(downloadUrl);
      });
  },
};

// Export the axios instance for direct use if needed
export default http;
