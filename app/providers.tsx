"use client";

import { UNAUTHED_ERR_MSG } from "@shared/const";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink, TRPCClientError } from "@trpc/client";
import { useEffect, useState } from "react";
import superjson from "superjson";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";

type Props = {
  children: React.ReactNode;
};

export default function Providers({ children }: Props) {
  const [queryClient] = useState(() => new QueryClient());
  const [trpcClient] = useState(() =>
    trpc.createClient({
      links: [
        httpBatchLink({
          url: "/api/trpc",
          transformer: superjson,
          fetch(input, init) {
            const adminSession = localStorage.getItem("admin_session");
            const headers = new Headers(init?.headers || {});

            if (adminSession) {
              headers.set("x-admin-session", "true");
            }

            return globalThis.fetch(input, {
              ...(init ?? {}),
              credentials: "include",
              headers,
            });
          },
        }),
      ],
    }),
  );

  useEffect(() => {
    const unsubscribeQuery = queryClient.getQueryCache().subscribe(event => {
      if (event.type === "updated" && event.action.type === "error") {
        const error = event.query.state.error;
        if (error instanceof TRPCClientError && error.message === UNAUTHED_ERR_MSG) {
          window.location.href = getLoginUrl();
        }
      }
    });

    const unsubscribeMutation = queryClient.getMutationCache().subscribe(event => {
      if (event.type === "updated" && event.action.type === "error") {
        const error = event.mutation.state.error;
        if (error instanceof TRPCClientError && error.message === UNAUTHED_ERR_MSG) {
          window.location.href = getLoginUrl();
        }
      }
    });

    return () => {
      unsubscribeQuery();
      unsubscribeMutation();
    };
  }, [queryClient]);

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </trpc.Provider>
  );
}
