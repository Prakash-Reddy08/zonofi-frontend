import React from 'react';
import { Provider } from 'react-redux';
import { RootNavigator } from '../navigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { store } from '@zonofi/seller-rtk-store';
import {
  colors,
  globalStyles,
  useNotificationServices,
  ErrorBoundary,
  FallbackWithoutNavigation,
  useInAppUpdates,
} from '@zonofi/zono-app';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors['lightTheme'].black,
  },
};

const App = () => {
  useInAppUpdates({
    enableAutoCheck: true,
    checkOnMount: true,
    checkOnForeground: false,
  });

  const {
    foregroundEventListener,
    onNotificationListener,
    onAppBootstrap,
    onBackgroundNotification,
    onMessagingInitialNotification,
    backgroundEventListener,
  } = useNotificationServices();

  React.useEffect(() => {
    onAppBootstrap();
    onBackgroundNotification();
    backgroundEventListener();
    onMessagingInitialNotification;
    const unsubscribeForegroundEventListener = foregroundEventListener();
    const unsubscribeNotificationListener = onNotificationListener();

    return () => {
      unsubscribeForegroundEventListener();
      unsubscribeNotificationListener();
    };
  }, []);

  return (
    <ErrorBoundary FallbackComponent={FallbackWithoutNavigation}>
      <Provider store={store}>
        <GestureHandlerRootView style={[globalStyles.flex1]}>
          <SafeAreaProvider>
            <SafeAreaView
              style={[globalStyles.flex1]}
              edges={['top', 'bottom']}
            >
              <ThemeProvider theme={theme}>
                <RootNavigator />
              </ThemeProvider>
            </SafeAreaView>
          </SafeAreaProvider>
        </GestureHandlerRootView>
      </Provider>
    </ErrorBoundary>
  );
};

export default App;
