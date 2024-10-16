import React from 'react';
import { Platform, View } from 'react-native';
import { Provider } from 'react-redux';
import { RootNavigator } from '../navigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { store } from '@zonofi/seller-rtk-store';
import {
  EmitterKeys,
  TourTooltip,
  checkForUpdate,
  colors,
  getSvgMaskPath,
  globalStyles,
  useNotificationServices,
} from '@zonofi/zono-app';
import { CopilotProvider } from 'react-native-copilot';
import mitt from 'mitt';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors['lightTheme'].black,
  },
};

export const emitter = mitt();

const App = () => {
  const {
    foregroundEventListener,
    onNotificationListener,
    onAppBootstrap,
    onBackgroundNotification,
  } = useNotificationServices();

  React.useEffect(() => {
    onAppBootstrap();
    onBackgroundNotification();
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

  const TooltipComponent = React.useCallback(
    () => (
      <TourTooltip
        emit={() => {
          emitter.emit(EmitterKeys.PAGECHANGED);
        }}
        onLastStepEmit={() => {
          emitter.emit(EmitterKeys.ONLASTPAGECHANGE);
        }}
      />
    ),
    []
  );
  const StepNumberComponent = React.useCallback(() => <View />, []);

  return (
    <Provider store={store}>
      <GestureHandlerRootView style={[globalStyles.flex1]}>
        <SafeAreaProvider>
          <CopilotProvider
            svgMaskPath={getSvgMaskPath}
            tooltipComponent={TooltipComponent}
            stepNumberComponent={StepNumberComponent}
            tooltipStyle={globalStyles.tooltip}
            androidStatusBarVisible={Platform.OS === 'android'}
          >
            <ThemeProvider theme={theme}>
              <RootNavigator />
            </ThemeProvider>
          </CopilotProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;
