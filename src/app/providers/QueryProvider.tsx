import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

// 1) Create a single QueryClient for the whole app
const client = new QueryClient({
  defaultOptions: {
    queries: {
      // 2) Keep data "fresh" for 60s to avoid refetch spam
      staleTime: 60_000,
      // 3) Don’t refetch just because the tab was focused again
      refetchOnWindowFocus: false,
      // 4) Be gentle with retries (you can tune this later)
      retry: 1,
    },
  },
});

// 5) Small wrapper so any child can use React Query hooks
// export default function QueryProvider({ children }: { children: React.ReactNode }) {
//   return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
// }

export const QueryProvider = ({ children }: { children: React.ReactNode }) => {
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};
