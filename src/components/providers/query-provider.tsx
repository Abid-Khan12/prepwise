"use client";

import { useState } from "react";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // Recommended: fewer refetches
            gcTime: 5 * 60 * 1000, // Default: unused cache lifetime
            retry: 1, // Recommended: faster error feedback
            refetchOnWindowFocus: false, // Optional: no refetch on tab switch
          },
          mutations: {
            retry: 0, // Important: avoids duplicate writes
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
