import React from 'react';
import { Provider } from 'react-redux';
import { RootNavigator } from '../navigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import _ from 'lodash';
import { store } from '@zonofi/seller-rtk-store';
import {
  EmitterKeys,
  TourTooltip,
  colors,
  getSvgMaskPath,
  globalStyles,
  useNotificationServices,
} from '@zonofi/zono-app';
import { CopilotProvider } from 'react-native-copilot';
import mitt from 'mitt';
import { Platform, View } from 'react-native';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors['lightTheme'].primary,
  },
};

export const emitter = mitt();

const App = () => {
  const {
    foregroundEventListener,
    onAppBootstrap,
    onAppOpenedInitialiNotification,
    onNotificationListener,
  } = useNotificationServices();

  React.useEffect(() => {
    onAppBootstrap();
    onAppOpenedInitialiNotification();
    const unsubforegroundEventListener = foregroundEventListener();
    const unsubNotificationListener = onNotificationListener();

    return () => {
      unsubforegroundEventListener();
      unsubNotificationListener();
    };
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
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;
