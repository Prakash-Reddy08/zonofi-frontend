import React, { Suspense } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Dimensions, Text, Linking } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Routes } from '../navigation';
import { isWeb, envConfig, bugsnagService } from '@zonofi/seller-helpers';
import { ZonoDarkTheme } from '@zonofi/seller-styles';
// import 'react-notifications-component/dist/theme.css';
import { Provider as ReduxProvider } from 'react-redux';
import {
  getToastState,
  persistor,
  store,
  useAppSelector,
} from '@zonofi/seller-store';
import { PersistGate } from 'redux-persist/integration/react';
import { fonts } from '../fonts';
import { SafeAreaView } from 'react-native';
import { ToastComponent } from '@zonofi/seller-components';
import {
  getStateFromPath,
  NavigationContainer,
} from '@react-navigation/native';
// import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom';

const entireScreenWidth = Dimensions.get('window').width;
const rem = !isWeb() ? entireScreenWidth / 411 : 1;
EStyleSheet.build({
  $rem: rem,
});
// console.log('env check', envConfig.getConfigValue('ENV'));

window.onerror = (msg, url, lineNo, columnNo, error) => {
  console.log(error);
  bugsnagService.notify({
    error,
  });
};
// const CommunicationWebApp = React.lazy(
//   () => import('communication-web-app/Module')
// );
// const CommunicationWebApp = import('communication-web-app/Module')

const Stack = createNativeStackNavigator();

// interface CommHomeProps {
//   navigation: any;
//   route: any;
// }
// const CommHome: React.FC<CommHomeProps> = () => {
//   return (
//     <View>
//       <CommunicationWebApp />
//       {/* <Text>MY MOMMY</Text> */}
//     </View>
//   );
// };

export const SomeHome = () => {
  return (
    <View>
      <Text>MY MOMMY</Text>
    </View>
  );
};

export default () => {
  return (
    <Suspense fallback={null}>
      <SafeAreaView
        style={{
          height: isWeb() ? '100vh' : '100%',
        }}
      >
        <style type="text/css">{fonts}</style>
        <ReduxProvider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <PaperProvider theme={ZonoDarkTheme}>
              <Routes />
              {/* <NavigationContainer
                linking={{
                  prefixes: ['seller-web-app://', 'zono://'],
                  config: {
                    initialRouteName: 'Communication',
                    screens: {
                      Communication: '/communication',
                    },
                  },
                  // getStateFromPath(path, config) {
                  //   // Return a state object here
                  //   console.log(path, config, 'OPKP');
                  //   // You can also reuse the default logic by importing `getStateFromPath` from `@react-navigation/native`
                  //   return getStateFromPath(path, config);
                  // },
                }}
                fallback={<Text>Loading...</Text>}
              >
                <Stack.Navigator>
                  <Stack.Screen name="Communication" component={SomeHome} />
                </Stack.Navigator>
              </NavigationContainer> */}
              {/* <NavigationContainer fallback={<Text>Loading ...</Text>}>
              <Stack.Navigator>
                <Stack.Screen  />

      
</Stack.Navigator>
              </NavigationContainer> */}
            </PaperProvider>
            <ToastComponent />
          </PersistGate>
        </ReduxProvider>
      </SafeAreaView>
    </Suspense>
  );
};
