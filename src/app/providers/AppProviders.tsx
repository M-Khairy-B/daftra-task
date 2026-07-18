import type { ReactNode } from 'react';
import { ErrorBoundary } from '../../shared/components/ErrorBoundary';
import { QueryProvider } from './QueryProvider';

// ErrorBoundary sits outermost so it catches errors from any provider or route.
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <QueryProvider>{children}</QueryProvider>
    </ErrorBoundary>
  );
}
