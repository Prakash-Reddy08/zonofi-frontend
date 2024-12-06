import React, { ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode; // The fallback UI to render in case of an error
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    // Log the error and stack trace to your error tracking service
    console.log(' fallback error => ', error, info?.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      // Render the custom fallback UI
      return this.props.fallback;
    }

    // Render the children if no error occurred
    return this.props.children;
  }
}
