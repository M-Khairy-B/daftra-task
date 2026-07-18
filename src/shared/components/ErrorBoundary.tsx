import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

// Must be a class component — React only supports error boundaries this way.
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // In a real app this would report to an error-tracking service.
    console.error('Uncaught error:', error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-slate-50 px-6 text-center">
        <span aria-hidden="true" className="text-5xl">
          💥
        </span>
        <h1 className="text-2xl font-bold text-slate-900">Something went wrong</h1>
        <p className="max-w-sm text-sm text-slate-500">
          An unexpected error occurred. Try reloading the page — if it keeps
          happening, please come back a little later.
        </p>
        <button
          type="button"
          onClick={this.handleReload}
          className="mt-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          Try Again
        </button>
      </div>
    );
  }
}
