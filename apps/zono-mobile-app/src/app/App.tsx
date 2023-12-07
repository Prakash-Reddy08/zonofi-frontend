import React, { useEffect, useState } from 'react';
import { Alert, Platform, View } from 'react-native';
import { Provider } from 'react-redux';
import { RootNavigator } from '../navigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { store } from '@zonofi/seller-rtk-store';
import { useFreeRasp } from 'freerasp-react-native';
import RNExitApp from 'react-native-exit-app';
import {
  EmitterKeys,
  TourTooltip,
  colors,
  getConfigValue,
  getSvgMaskPath,
  globalStyles,
  useNotificationServices,
} from '@zonofi/zono-app';
import { CopilotProvider } from 'react-native-copilot';
import mitt from 'mitt';
import SpInAppUpdates, {
  NeedsUpdateResponse,
  IAUUpdateKind,
  StartUpdateOptions,
} from 'sp-react-native-in-app-updates';
import { Button } from 'react-native';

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
  const {
    foregroundEventListener,
    onAppBootstrap,
    onAppOpenedInitialiNotification,
    onNotificationListener,
  } = useNotificationServices();
  const inAppUpdates = new SpInAppUpdates(
    false // isDebug
  );
  const [riskDetected, setRiskDetected] = useState(false);
  const [risk, setRisk] = useState('');

  // app configuration
  const config = {
    androidConfig: {
      packageName: getConfigValue('PACKAGE_NAME'),
      certificateHashes: [''],
    },
    iosConfig: {
      appBundleId: getConfigValue('PACKAGE_NAME'),
      appTeamId: 'your_team_ID',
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

  // React.useEffect(() => {
  //   // curVersion is optional if you don't provide it will automatically take from the app using react-native-device-info
  //   inAppUpdates.checkNeedsUpdate().then((result) => {
  //     if (result.shouldUpdate) {
  //       let updateOptions: StartUpdateOptions = {};
  //       if (Platform.OS === 'android') {
  //         // android only, on iOS the user will be promped to go to your app store page
  //         updateOptions = {
  //           updateType: IAUUpdateKind.FLEXIBLE,
  //         };
  //       }
  //       inAppUpdates.startUpdate(updateOptions); // https://github.com/SudoPlz/sp-react-native-in-app-updates/blob/master/src/types.ts#L78
  //     }
  //   });
  // }, []);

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
      <Button
        title="APP UPDATE AVAILABLE"
        onPress={() => {
          inAppUpdates.checkNeedsUpdate().then((result) => {
            Alert.alert(`${JSON.stringify(result)} --- RESULT ==== ${result}`);
            if (result.shouldUpdate) {
              let updateOptions: StartUpdateOptions = {};
              if (Platform.OS === 'android') {
                // android only, on iOS the user will be promped to go to your app store page
                updateOptions = {
                  updateType: IAUUpdateKind.FLEXIBLE,
                };
              }
              inAppUpdates.startUpdate(updateOptions); // https://github.com/SudoPlz/sp-react-native-in-app-updates/blob/master/src/types.ts#L78
            }
          });
        }}
      />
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
