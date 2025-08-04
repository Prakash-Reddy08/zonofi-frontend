import React from 'react';
import { Provider } from 'react-redux';
import { RootNavigator } from '../navigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { store } from '@zonofi/seller-rtk-store';
import {
  checkForUpdate,
  colors,
  globalStyles,
  useNotificationServices,
  ErrorBoundary,
  FallbackWithoutNavigation,
  useInAppUpdates,
} from '@zonofi/zono-app';
import { SafeAreaProvider } from 'react-native-safe-area-context';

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
    checkOnForeground: true,
  });

  const {
    foregroundEventListener,
    onNotificationListener,
    onAppBootstrap,
    onBackgroundNotification,
    backgroundEventListener,
  } = useNotificationServices();

  React.useEffect(() => {
    onAppBootstrap();
    onBackgroundNotification();
    backgroundEventListener();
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
            <ThemeProvider theme={theme}>
              <RootNavigator />
            </ThemeProvider>
          </SafeAreaProvider>
        </GestureHandlerRootView>
      </Provider>
    </ErrorBoundary>
  );
};

export default App;
