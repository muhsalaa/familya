import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { AlertCircle, CheckCircle } from 'lucide-react';
import * as React from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { AuthLoader } from '@/components/common/auth-loader';
import { Loader } from '@/components/common/loader';
import { MainErrorFallback } from '@/components/common/main-error-boundary';
import { ThemeProvider } from '@/components/common/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { queryConfig } from '@/lib/react-query';

type AppProviderProps = React.PropsWithChildren;

export const AppProvider = ({ children }: AppProviderProps) => {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: queryConfig,
      }),
  );

  return (
    <React.Suspense fallback={<Loader />}>
      <ErrorBoundary FallbackComponent={MainErrorFallback}>
        <QueryClientProvider client={queryClient}>
          {import.meta.env.DEV && <ReactQueryDevtools />}
          <Toaster
            icons={{
              error: <AlertCircle className="h-5 w-5" />,
              success: <CheckCircle className="h-5 w-5" />,
            }}
          />
          <ThemeProvider>
            <AuthLoader>{children}</AuthLoader>
          </ThemeProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </React.Suspense>
  );
};
