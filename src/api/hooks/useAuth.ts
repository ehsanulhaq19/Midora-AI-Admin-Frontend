import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useAppDispatch } from "@/store/hooks";
import {
  loginSuccess,
  logout as logoutAction,
  initializeAuth,
} from "@/store/slices/authSlice";
import { tokenManager } from "@/lib/token-manager";
import * as authApi from "../auth/authApi";
import type { LoginRequest, User } from "../auth/types";
import type {
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ForgotPasswordResponse,
} from "../auth/types";

/**
 * Custom hook for user login
 */
export const useLogin = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authApi.login(credentials),
    onSuccess: async (response) => {
      if (response.success && response.data) {
        const { access_token, refresh_token } = response.data;

        // Store tokens in cookies via token manager
        tokenManager.storeTokens(access_token, refresh_token, "email");

        try {
          // Fetch user profile
          const userResponse = await authApi.getCurrentUser();

          if (userResponse.success && userResponse.data) {
            // Update Redux state
            dispatch(
              loginSuccess({
                user: userResponse.data,
                accessToken: access_token,
                refreshToken: refresh_token,
                authMethod: "email",
              }),
            );

            // Set user data in query cache
            queryClient.setQueryData(["currentUser"], userResponse.data);

            toast.success("Login successful!");
            router.push("/dashboard");
          }
        } catch (error) {
          console.error("Failed to fetch user profile:", error);
          toast.error("Login successful, but failed to fetch user profile");

          // Still store the tokens even if user fetch fails
          dispatch(
            loginSuccess({
              user: null as any, // Will be fetched on next load
              accessToken: access_token,
              refreshToken: refresh_token,
              authMethod: "email",
            }),
          );

          router.push("/dashboard");
        }
      } else {
        toast.error("Login failed. Please try again.");
      }
    },
    onError: (error: any) => {
      const errorMessage =
        error.response?.data?.detail?.error_message ||
        error.message ||
        "Login failed";
      toast.error(errorMessage);
      console.error("Login error:", error);
    },
  });
};

/**
 * Custom hook for token refresh
 */
export const useRefreshToken = () => {
  return useMutation({
    mutationFn: (refreshToken: string) => authApi.refreshToken(refreshToken),
    onSuccess: (response) => {
      if (response.success && response.data) {
        const { access_token, refresh_token } = response.data;

        // Update tokens in token manager
        tokenManager.updateAccessToken(access_token);
        tokenManager.updateRefreshToken(refresh_token);
      }
    },
    onError: (error: any) => {
      console.error("Token refresh error:", error);
      // Clear tokens and redirect to login
      tokenManager.clearTokens();
      window.location.href = "/login";
    },
  });
};

/**
 * Custom hook for user logout
 */
export const useLogout = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      try {
        await authApi.logout();
      } catch (error) {
        // Continue with logout even if API call fails
        console.error("Logout API error:", error);
      }
    },
    onSuccess: () => {
      // Clear tokens from cookies
      tokenManager.clearTokens();

      // Clear Redux state
      dispatch(logoutAction());

      // Clear all queries
      queryClient.clear();

      toast.success("Logged out successfully");
      router.push("/login");
    },
    onError: (error: any) => {
      // Even on error, clear local state
      tokenManager.clearTokens();
      dispatch(logoutAction());
      queryClient.clear();

      toast.error("Logout completed");
      router.push("/login");
    },
  });
};

/**
 * Custom hook to get current user
 */
export const useCurrentUser = () => {
  const accessToken = tokenManager.getAccessToken();

  return useQuery({
    queryKey: ["currentUser"],
    queryFn: async () => {
      if (!accessToken) {
        throw new Error("No access token available");
      }
      const response = await authApi.getCurrentUser();
      return response.data;
    },
    enabled: !!accessToken,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
};

/**
 * Custom hook to check authentication status
 */
export const useAuthStatus = () => {
  const hasTokens = tokenManager.hasValidTokens();
  const accessToken = tokenManager.getAccessToken();
  const isExpired = tokenManager.isAccessTokenExpired();

  return {
    isAuthenticated: hasTokens && !isExpired,
    hasTokens,
    isExpired,
    accessToken,
  };
};

/**
 * Custom hook to initialize auth from stored tokens
 */
export const useInitializeAuth = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const tokens = tokenManager.getTokens();

      if (!tokens.accessToken || !tokens.refreshToken) {
        throw new Error("No tokens found");
      }

      // Check if token is expired
      if (tokenManager.isAccessTokenExpired()) {
        // Try to refresh
        const refreshResponse = await authApi.refreshToken(tokens.refreshToken);

        if (refreshResponse.success && refreshResponse.data) {
          tokenManager.updateAccessToken(refreshResponse.data.access_token);
          tokenManager.updateRefreshToken(refreshResponse.data.refresh_token);
          tokens.accessToken = refreshResponse.data.access_token;
          tokens.refreshToken = refreshResponse.data.refresh_token;
        } else {
          throw new Error("Token refresh failed");
        }
      }

      // Fetch current user
      const userResponse = await authApi.getCurrentUser();

      if (userResponse.success && userResponse.data) {
        return {
          user: userResponse.data,
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          authMethod: tokens.authMethod || "email",
        };
      }

      throw new Error("Failed to fetch user");
    },
    onSuccess: (data) => {
      dispatch(
        initializeAuth({
          user: data.user,
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          authMethod: data.authMethod as "email",
        }),
      );

      queryClient.setQueryData(["currentUser"], data.user);
    },
    onError: (error) => {
      console.error("Auth initialization error:", error);
      tokenManager.clearTokens();
    },
  });
};

/**
 * Hook to initiate forgot-password flow
 */
export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (payload: ForgotPasswordRequest) =>
      authApi.forgotPassword(payload),
    onSuccess: (response: ForgotPasswordResponse) => {
      if (response?.success) {
        toast.success(response.data?.message || "Password reset code sent");
      } else {
        toast.error("Failed to send password reset code");
      }
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.detail?.error_message ||
        error.message ||
        "Failed to send password reset code";
      toast.error(msg);
    },
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: (payload: ResetPasswordRequest) =>
      authApi.resetPassword(payload),
    onSuccess: (response: any) => {
      if (response?.success) {
        toast.success(response.data?.message || "Password reset successfully");
      } else {
        toast.error("Failed to reset password");
      }
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.detail?.error_message ||
        error.message ||
        "Failed to reset password";
      toast.error(msg);
    },
  });
};
