import axios from "axios";
import { makeApiCall } from "@/api/mixinApi/api";
import { appConfig } from "@/config/app";
import type {
  LoginRequest,
  LoginResponse,
  RefreshTokenResponse,
  UserResponse,
} from "./types";

const API_BASE_URL = appConfig.backendUrl;
const API_VERSION = "/api/v1";

/**
 * Login with email and password
 * Uses makeApiCall with noAuth flag since user isn't authenticated yet
 */
export const login = async (
  credentials: LoginRequest,
): Promise<LoginResponse> => {
  return makeApiCall<LoginResponse>({
    url: "auth/login",
    method: "POST",
    data: credentials,
    noAuth: true, // No auth token needed for login
  });
};

/**
 * Refresh access token using refresh token
 *
 * IMPORTANT: This MUST use axios directly (not makeApiCall) to avoid circular dependency.
 * The makeApiCall function imports this function to handle token refresh on 401 errors.
 * If we use makeApiCall here, it creates an infinite loop.
 */
export const refreshToken = async (
  refreshToken: string,
): Promise<RefreshTokenResponse> => {
  const response = await axios.post<RefreshTokenResponse>(
    `${API_BASE_URL}${API_VERSION}/auth/refresh`,
    { refresh_token: refreshToken },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return response.data;
};

/**
 * Get current user profile
 * Uses makeApiCall which automatically adds the auth token from cookies
 */
export const getCurrentUser = async (): Promise<UserResponse> => {
  return makeApiCall<UserResponse>({
    url: "auth/me",
    method: "GET",
  });
};

/**
 * Logout user
 * Uses makeApiCall which automatically adds the auth token from cookies
 */
export const logout = async (): Promise<void> => {
  await makeApiCall<void>({
    url: "auth/logout",
    method: "POST",
  });
};

/**
 * Initiate forgot-password flow by sending an OTP/code to user's email
 */
export const forgotPassword = async (payload: { email: string }) => {
  return makeApiCall<any>({
    url: "auth/forgot-password",
    method: "POST",
    data: payload,
    noAuth: true,
  });
};

export const resetPassword = async (payload: {
  email: string;
  otp_code: string;
  new_password: string;
}) => {
  return makeApiCall<any>({
    url: "auth/reset-password",
    method: "POST",
    data: payload,
    noAuth: true,
  });
};
