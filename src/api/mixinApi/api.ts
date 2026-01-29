import axios, { AxiosRequestConfig, AxiosResponse, AxiosError } from "axios";
import { toast } from "react-hot-toast";
import { tokenManager } from "@/lib/token-manager";
import { appConfig } from "@/config/app";
import { refreshToken as refreshTokenApi } from "@/api/auth/authApi";

interface basicParams extends AxiosRequestConfig {
  url: string;
  method?: "GET" | "POST" | "PATCH" | "DELETE" | "PUT";
  noAuth?: true;
  isFormData?: boolean;
  _retry?: boolean; // Internal flag to prevent infinite retry loops
}

interface paramsWithConfig extends basicParams {
  sendConfig: true;
}

interface paramsWithoutConfig extends basicParams {
  sendConfig?: never;
}

function makeApiCall<T>(
  params: paramsWithConfig
): Promise<AxiosResponse<T, any>>;
function makeApiCall<T>(params: paramsWithoutConfig): Promise<T>;

async function makeApiCall<T>({
  url,
  method = "GET",
  data,
  noAuth,
  sendConfig,
  isFormData = false,
  headers: customHeaders = {},
  _retry = false,
  ...config
}: paramsWithConfig | paramsWithoutConfig) {
  // Get token from token manager (cookies)
  const token = noAuth ? null : tokenManager.getAccessToken();

  // @ts-ignore
  const headers: Record<string, string> = {
    ...(token && !noAuth ? { Authorization: `Bearer ${token}` } : {}),
    ...customHeaders,
  };

  if (!isFormData && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  try {
    const response = await axios<T>({
      method,
      data,
      url: `${appConfig.backendUrl}/api/v1/${url}`,
      headers,
      timeout: appConfig.apiTimeout,
      ...config,
    });

    return sendConfig ? response : response.data;
  } catch (error: any) {
    const axiosError = error as AxiosError;
    const response = axiosError.response;
    const SESSION_TOAST_ID = "session-expired";

    // Handle 401 Unauthorized - Try to refresh token
    if (response?.status === 401 && !_retry && !noAuth) {
      try {
        const refreshTokenValue = tokenManager.getRefreshToken();
        
        if (!refreshTokenValue) {
          throw new Error('No refresh token available');
        }

        // Attempt to refresh the token
        const refreshResponse = await refreshTokenApi(refreshTokenValue);
        
        if (refreshResponse.success && refreshResponse.data) {
          // Update tokens in token manager
          tokenManager.updateAccessToken(refreshResponse.data.access_token);
          tokenManager.updateRefreshToken(refreshResponse.data.refresh_token);

          // Retry the original request with new token
          return makeApiCall<T>({
            url,
            method,
            data,
            noAuth,
            sendConfig,
            isFormData,
            headers: customHeaders,
            _retry: true, // Mark as retry to prevent infinite loops
            ...config,
          } as any);
        }
      } catch (refreshError) {
        // Refresh token failed - logout user
        toast.error("Session expired. Please log in again.", { id: SESSION_TOAST_ID });
        tokenManager.clearTokens();

        setTimeout(() => {
          window.location.href = "/admin/login";
        }, 1500);

        // Throw to let callers handle the failure as needed
        throw refreshError;
      }
    }

    // Handle other 401 errors (after retry or if refresh failed)
    // Don't show a session-expired toast for no-auth requests (e.g. login)
    if (response?.status === 401 && !noAuth) {
      toast.error("Session expired or invalid. Please log in again.", { id: SESSION_TOAST_ID });
      tokenManager.clearTokens();

      setTimeout(() => {
        window.location.href = "/admin/login";
      }, 1500);
    }

    // Handle 403 Forbidden
    if (response?.status === 403) {
      toast.error("You are not authorized to access this page.");
      window.location.href = "/admin/login";
    }

    throw error;
  }
}

export interface errType {
  message: string;
  code: number | string;
  err?: any;
}

function checkErrorHasMessage(err: any): err is errType {
  return err?.message !== undefined;
}

export { makeApiCall, checkErrorHasMessage };
