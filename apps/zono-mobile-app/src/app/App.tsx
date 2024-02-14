import React, { useEffect, useState } from 'react';
import { Alert, Platform, Text, View } from 'react-native';
import { Provider } from 'react-redux';
import { RootNavigator } from '../navigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { store } from '@zonofi/seller-rtk-store';
import { useFreeRasp } from 'freerasp-react-native';
import RNExitApp from 'react-native-exit-app';
import {
  AppName,
  EmitterKeys,
  TourTooltip,
  colors,
  getConfigValue,
  getSvgMaskPath,
  globalStyles,
  // useNotificationServices,
} from '@zonofi/zono-app';
import { CopilotProvider } from 'react-native-copilot';
import mitt from 'mitt';
import SpInAppUpdates, {
  IAUUpdateKind,
  StartUpdateOptions,
} from 'sp-react-native-in-app-updates';
import Config from 'react-native-ultimate-config';
import UltimateConfig from 'react-native-ultimate-config';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors['lightTheme'].primary,
  },
};

const fridaIndicator = 'frida-server';

export const emitter = mitt();

const App = () => {
  // const {
  //   foregroundEventListener,
  //   onAppBootstrap,
  //   onAppOpenedInitialiNotification,
  //   onNotificationListener,
  // } = useNotificationServices();
  const inAppUpdates = new SpInAppUpdates(false);
  const [riskDetected, setRiskDetected] = useState(false);
  const [risk, setRisk] = useState('');

  // app configuration
  const config = {
    androidConfig: {
      packageName: Config.BUNDLE_ID,
      certificateHashes: [''],
    },
    iosConfig: {
      appBundleId: Config.BUNDLE_ID,
      appTeamId: getConfigValue('APPLE_TEAM_ID'),
    },
    watcherMail: 'your_email_address@example.com',
    isProd: !__DEV__,
  };
  // reactions for detected threats
  const actions = {
    // Android & iOS
    privilegedAccess: () => {
      setRiskDetected(true);
      setRisk('privilegedAccess');
    },
    // Android & iOS
    debug: () => {
      setRiskDetected(true);
      setRisk('debug');
    },
    // Android & iOS
    simulator: () => {
      setRiskDetected(true);
      setRisk('simulator');
    },
    // Android & iOS
    hooks: () => {
      setRiskDetected(true);
      setRisk('hooks');
    },
  };

  useFreeRasp(config, actions);

  useEffect(() => {
    if (!__DEV__) {
      if (
        riskDetected ||
        (global.Buffer && global.Buffer.from(fridaIndicator))
      ) {
        Alert.alert('ALERT', `Something went wrong!`, [
          { text: 'Exit', onPress: () => RNExitApp.exitApp() },
        ]);
      }
    }
  }, [riskDetected, risk]);

  // React.useEffect(() => {
  //   onAppBootstrap();
  //   onAppOpenedInitialiNotification();
  //   const unsubforegroundEventListener = foregroundEventListener();
  //   const unsubNotificationListener = onNotificationListener();

  //   return () => {
  //     unsubforegroundEventListener();
  //     unsubNotificationListener();
  //   };
  // }, []);

  React.useEffect(() => {
    inAppUpdates.checkNeedsUpdate().then((result) => {
      if (result.shouldUpdate) {
        let updateOptions: StartUpdateOptions = {};
        if (Platform.OS === 'android') {
          updateOptions = {
            updateType: IAUUpdateKind.FLEXIBLE,
          };
        }
        inAppUpdates.startUpdate(updateOptions);
      }
    });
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
          {UltimateConfig.APP === AppName.SALES_REP ? (
            <ThemeProvider theme={theme}>
              <RootNavigator />
            </ThemeProvider>
          ) : (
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
          )}
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;
