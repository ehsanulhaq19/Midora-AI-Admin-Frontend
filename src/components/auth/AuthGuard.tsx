"use client";
 
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { Spinner } from "@/components/ui/loaders";
import MidoraIcon from "@/icons/midora-icon";
import { tokenManager } from "@/lib/token-manager";
import { useInitializeAuth } from "@/api/hooks/useAuth";

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({
  children,
  fallback = (
    <div className="min-h-screen app-bg-primary flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <div className="rounded-full p-4 flex items-center justify-center">
          <div className="animate-spin text-[40px] text-[var(--Color-Text-Text-Brand,#6B4392)]">
            <MidoraIcon width={40} height={40} />
          </div>
        </div>

        <h2 className="app-text-secondary ml-10 lg:ml-0 lg:mt-0 !font-[Poppins] !text-[24px] font-normal leading-[24px] tracking-[-1.2px]">
          Checking authentication...
        </h2>
      </div>
    </div>
  ),
}) => {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const initAuthMutation = useInitializeAuth();

  // Initialize auth from cookies on mount
  useEffect(() => {
    const hasValidTokens = tokenManager.hasValidTokens();
    if (hasValidTokens && !isAuthenticated) {
      initAuthMutation.mutate();
    }
  }, []);

  useEffect(() => {
    if (!isLoading && !initAuthMutation.isPending) {
      const hasValidTokens = tokenManager.hasValidTokens();

      if (!isAuthenticated && !hasValidTokens) {
        const currentPath = window.location.pathname;
        const loginUrl = `/login${
          currentPath !== "/login"
            ? `?returnUrl=${encodeURIComponent(currentPath)}`
            : ""
        }`;
        router.push(loginUrl);
      }
    }
  }, [isAuthenticated, isLoading, initAuthMutation.isPending, router]);

  if (isLoading || initAuthMutation.isPending) {
    return <>{fallback}</>;
  }

  if (isAuthenticated || tokenManager.hasValidTokens()) {
    return <>{children}</>;
  }

  return null;
};

// export const AuthGuard: React.FC<{ children: React.ReactNode; fallback?: React.ReactNode }> = ({
//   children,
//   fallback = <div>Checking authentication...</div>,
// }) => {
//   // TEMPORARY: always treat as authenticated
//   const isAuthenticated = true;

//   if (!isAuthenticated) {
//     return <>{fallback}</>;
//   }

//   return <>{children}</>;
// };

