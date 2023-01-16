import React from 'react';
import { Provider } from 'react-redux';
import { Provider as PaperProvider } from 'react-native-paper';
import {
  dispatch,
  persistor,
  store,
  updateSellerWebAppTokens,
  updateToken,
} from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './navigation';
import { fonts } from '../fonts';
import { PubNubProvider } from 'pubnub-react';
import { Button, Dimensions, SafeAreaView, Text, View } from 'react-native';
import { ChannelsScreen } from './screens';
import Pubnub from 'pubnub';
import { getConfigValue, isWeb } from '@zonofi/shared';
import _ from 'lodash';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ZonoDarkTheme } from '@zonofi/seller-styles';
import EStyleSheet from 'react-native-extended-stylesheet';

const pubNubClient = new Pubnub({
  publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
  subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
  secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
  uuid: _.uniqueId(),
});

const entireScreenWidth = Dimensions.get('window').width;
const rem = !isWeb() ? entireScreenWidth / 411 : 1;
EStyleSheet.build({
  $rem: rem,
});

const App = ({ tokens }) => {
  React.useEffect(() => {
    console.log(
      tokens,
      getConfigValue('PUBNUB_PUBLISH_KEY'),
      store.getState(),
      'PROPS-COMAPP'
    );
    if (tokens) {
      if (tokens?.token) {
        dispatch(updateToken(tokens.token));
      }
      dispatch(updateSellerWebAppTokens(tokens));
    }
  }, [tokens]);

  return (
    <SafeAreaView style={{ height: '100vh' }}>
      <style type="text/css">{fonts}</style>
      {/* <View>
        <Text>HELLO GOPAL, HOW ARE YOU?</Text>
      </View> */}
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <PubNubProvider client={pubNubClient}>
            <GestureHandlerRootView style={{ flex: 1 }}>
              <BottomSheetModalProvider>
                <PaperProvider theme={ZonoDarkTheme}>
                  <AppNavigator />
                </PaperProvider>
              </BottomSheetModalProvider>
            </GestureHandlerRootView>
          </PubNubProvider>
        </PersistGate>
      </Provider>
    </SafeAreaView>
  );
};

export default App;
