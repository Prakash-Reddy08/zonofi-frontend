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
} from '@zonofi/zono-app';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CallScreen } from '../screens/call-screen/call-screen';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors['lightTheme'].black,
  },
};

const App = () => {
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

  React.useEffect(() => {
    checkForUpdate();
  }, []);

  return (
    // <ErrorBoundary FallbackComponent={FallbackWithoutNavigation}>
    //   <Provider store={store}>
    //     <GestureHandlerRootView style={[globalStyles.flex1]}>
    //       <SafeAreaProvider>
    //         <ThemeProvider theme={theme}>
    //           <RootNavigator />
    //         </ThemeProvider>
    //       </SafeAreaProvider>
    //     </GestureHandlerRootView>
    //   </Provider>
    // </ErrorBoundary>
    <CallScreen />
  );
};

export default App;
