import React from 'react';
import { Platform, View } from 'react-native';
import { Provider } from 'react-redux';
import { RootNavigator } from '../navigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { store } from '@zonofi/seller-rtk-store';
// import { useFreeRasp } from 'freerasp-react-native';
// import RNExitApp from 'react-native-exit-app';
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
import SpInAppUpdates, {
  IAUInstallStatus,
  IAUUpdateKind,
  StartUpdateOptions,
} from 'sp-react-native-in-app-updates';
// import Config from 'react-native-ultimate-config';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MessageTemplate } from '@zonofi/chats';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors['lightTheme'].black,
  },
};

// const fridaIndicator = 'frida-server';

export const emitter = mitt();

const App = () => {
  const {
    foregroundEventListener,
    onAppBootstrap,
    onAppOpenedInitialiNotification,
    onNotificationListener,
    onMessagingInitialNotification,
  } = useNotificationServices();
  // const [riskDetected, setRiskDetected] = useState(false);
  // const [risk, setRisk] = useState('');

  // app configuration
  // const config = {
  //   androidConfig: {
  //     packageName: Config.BUNDLE_ID,
  //     certificateHashes: [''],
  //   },
  //   iosConfig: {
  //     appBundleId: Config.BUNDLE_ID,
  //     appTeamId: Config.NX_APPLE_TEAM_ID,
  //   },
  //   watcherMail: 'your_email_address@example.com',
  //   isProd: !__DEV__,
  // };
  // reactions for detected threats
  // const actions = {
  //   // Android & iOS
  //   privilegedAccess: () => {
  //     setRiskDetected(true);
  //     setRisk('privilegedAccess');
  //   },
  //   // Android & iOS
  //   debug: () => {
  //     setRiskDetected(true);
  //     setRisk('debug');
  //   },
  //   // Android & iOS
  //   simulator: () => {
  //     setRiskDetected(true);
  //     setRisk('simulator');
  //   },
  //   // Android & iOS
  //   hooks: () => {
  //     setRiskDetected(true);
  //     setRisk('hooks');
  //   },
  // };

  // useFreeRasp(config, actions);

  // useEffect(() => {
  //   if (!__DEV__) {
  //     if (
  //       riskDetected ||
  //       (global.Buffer && global.Buffer.from(fridaIndicator))
  //     ) {
  //       Alert.alert('ALERT', `Something went wrong!`, [
  //         { text: 'Exit', onPress: () => RNExitApp.exitApp() },
  //       ]);
  //     }
  //   }
  // }, [riskDetected, risk]);

  React.useEffect(() => {
    onAppBootstrap();
    onMessagingInitialNotification();
    const unsubforegroundEventListener = foregroundEventListener();
    const unsubNotificationListener = onNotificationListener();

    return () => {
      unsubforegroundEventListener();
      unsubNotificationListener();
    };
  }, []);

  const checkForUpdate = async () => {
    const inAppUpdates = new SpInAppUpdates(
      false // isDebug
    );
    // curVersion is optional if you don't provide it will automatically take from the app using react-native-device-info
    try {
      await inAppUpdates.checkNeedsUpdate().then((result) => {
        try {
          if (result.shouldUpdate) {
            let updateOptions: StartUpdateOptions = {};
            if (Platform.OS === 'android') {
              // android only, on iOS the user will be promped to go to your app store page
              updateOptions = {
                updateType: IAUUpdateKind.IMMEDIATE,
              };
            }
            if (Platform.OS === 'ios') {
              updateOptions = {
                title: 'Update available',
                message:
                  'There is a new version of the app available on the App Store, do you want to update it?',
                buttonUpgradeText: 'Update',
                buttonCancelText: 'Cancel',
              };
            }
            inAppUpdates.addStatusUpdateListener((downloadStatus) => {
              console.log('download status', downloadStatus);
              if (downloadStatus.status === IAUInstallStatus.DOWNLOADED) {
                console.log('downloaded');
                inAppUpdates.installUpdate();
                inAppUpdates.removeStatusUpdateListener((finalStatus) => {
                  console.log('final status', finalStatus);
                });
              }
            });
            inAppUpdates.startUpdate(updateOptions);
          }
        } catch (error) {
          console.log(error);
        }
      });
    } catch (error) {
      console.log(error);
    }
  };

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
          {/* {UltimateConfig.APP === AppName.SALES_REP ? (
            <ThemeProvider theme={theme}>
              <RootNavigator />
            </ThemeProvider>
          ) : ( */}
          <CopilotProvider
            svgMaskPath={getSvgMaskPath}
            tooltipComponent={TooltipComponent}
            stepNumberComponent={StepNumberComponent}
            tooltipStyle={globalStyles.tooltip}
            androidStatusBarVisible={Platform.OS === 'android'}
          >
            <ThemeProvider theme={theme}>
              {/* <RootNavigator /> */}
              <View style={{ margin: 20 }}>
                <MessageTemplate />
              </View>
            </ThemeProvider>
          </CopilotProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;
