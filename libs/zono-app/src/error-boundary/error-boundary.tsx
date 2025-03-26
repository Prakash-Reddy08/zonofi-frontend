import React, { type ComponentType, type PropsWithChildren } from 'react';
import {
  FallbackComponent,
  FallbackComponentProps,
} from './fallback-component';
import NewRelic from 'newrelic-react-native-agent';
import Bugsnag from '@bugsnag/react-native';

export type Props = PropsWithChildren<{
  FallbackComponent: ComponentType<FallbackComponentProps>;
  onError?: (error: Error, stackTrace: string) => void;
}>;

type State = { error: Error | null };

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static defaultProps: {
    FallbackComponent: ComponentType<FallbackComponentProps>;
  } = {
    FallbackComponent: FallbackComponent,
  };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    if (typeof this.props.onError === 'function') {
      NewRelic.logAll(
        error,
        new Map([['componentStack', info.componentStack]])
      );
      Bugsnag.notify(error);
      this.props.onError(error, info.componentStack);
    }
  }

  resetError: () => void = () => {
    this.setState({ error: null });
  };

  render() {
    const { FallbackComponent } = this.props;

    return this.state.error ? (
      <FallbackComponent
        error={this.state.error}
        resetError={this.resetError}
      />
    ) : (
      this.props.children
    );
  }
}
