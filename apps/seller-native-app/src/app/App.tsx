import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { colors, isWeb } from '@zonofi/shared';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { ToastComponent } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/shared';
import _ from 'lodash';
import { PubNubProvider } from 'pubnub-react';
import PubNub from 'pubnub';
import { ZonoDarkTheme } from './themes';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Dimensions } from 'react-native';

const entireScreenWidth = Dimensions.get('window').width;
const rem = !isWeb() ? entireScreenWidth / 411 : 1;
EStyleSheet.build({
  $rem: rem,
});

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.black.color,
  },
};

const pubNubClient = new PubNub({
  publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
  subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
  secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
  uuid: _.uniqueId(),
});

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <BottomSheetModalProvider>
            <ThemeProvider theme={ZonoDarkTheme}>
              <PubNubProvider client={pubNubClient}>
                <RootNavigator />
              </PubNubProvider>
            </ThemeProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </PersistGate>
      <ToastComponent />
    </Provider>
  );
};

export default App;
