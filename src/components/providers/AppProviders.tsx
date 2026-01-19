"use client";

import React, { useEffect, useState } from "react";
import { ThemeProvider } from "@/hooks/use-theme";
import { LanguageProvider } from "@/hooks/use-language";
import { ThemeInitializer } from "@/components/ui/theme-initializer";
import { ReduxProvider } from "@/components/providers/ReduxProvider";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";

interface AppProvidersProps {
  children: React.ReactNode;
}

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  const [mounted, setMounted] = useState(false);

  // Create QueryClient once
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: true,
          },
        },
      })
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch
  if (!mounted) {
    return <div className="min-h-screen app-bg-primary" />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <ThemeProvider>
          <ThemeInitializer />
          <ReduxProvider>
            <div className="min-h-screen app-bg-primary">{children}</div>
            <Toaster position="top-right" />
          </ReduxProvider>
        </ThemeProvider>
      </LanguageProvider>

      {/* React Query DevTools */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};
