import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "./github";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // treat data as fresh for 5 minutes
      refetchOnWindowFocus: false, // don't spend rate limit on tab switches
      retry: (failureCount, error) => {
        // Retrying a 404 or a rate limit won't help, so fail immediately
        if (error instanceof ApiError && [404, 403, 429].includes(error.status)) {
          return false;
        }
        return failureCount < 2; // retry other errors (network, 500s) up to 2 times
      },
    },
  },
});