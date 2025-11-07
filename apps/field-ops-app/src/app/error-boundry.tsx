import React from 'react';
import './app.scss';
import { marked } from 'marked';

type ErrorBoundaryProps = {
  children?: React.ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
  errorComponentStack: string;
};

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorComponentStack: '',
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  async componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.log('error: ', { error, errorInfo });

    const errorComponentStack = errorInfo.componentStack || '';

    try {
      const html = await marked.parse(errorComponentStack);
      this.setState({
        error,
        errorInfo,
        errorComponentStack: html,
      });
    } catch (err) {
      console.error('Error converting componentStack to HTML:', err);
      this.setState({
        error,
        errorInfo,
        errorComponentStack: errorComponentStack, // fallback to plain text
      });
    }
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <div
          className="font-semibold"
          style={{
            color: 'red',
            padding: '1rem',
            boxSizing: 'border-box',
            width: '100%',
            height: '100%',
            overflow: 'hidden',
          }}
        >
          <h2>Something went wrong.</h2>
          <div
            className="font-regular"
            style={{ color: 'red', marginBottom: '1rem' }}
          >
            <strong>Error:</strong> {this.state.error.message}
          </div>
          {this.state.errorComponentStack && (
            <div
              className="font-regular"
              style={{ overflow: 'auto', whiteSpace: 'pre-wrap' }}
              dangerouslySetInnerHTML={{
                __html: this.state.errorComponentStack,
              }}
            />
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
