import React from 'react';
import { Provider } from 'react-redux';
import { Provider as PaperProvider } from 'react-native-paper';
import {
  dispatch,
  persistor,
  store,
  updateChannelNavigation,
  updateSelectedChannelWorkspaceID,
  updateSellerWebAppTokens,
  updateToken,
} from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './navigation';
import { fonts } from '../fonts';
import { PubNubProvider } from 'pubnub-react';
import { Dimensions, SafeAreaView } from 'react-native';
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

const App = ({ tokens, workspaceId }) => {
  React.useEffect(() => {
    if (tokens) {
      if (tokens?.token) {
        dispatch(updateToken(tokens.token));
      }
      dispatch(updateSellerWebAppTokens(tokens));
      if (workspaceId) {
        dispatch(updateSelectedChannelWorkspaceID(workspaceId));
      }
    }
  }, [tokens, workspaceId]);

  React.useEffect(() => {
    dispatch(updateChannelNavigation(''));
  }, []);

  return (
    <SafeAreaView style={{ height: '100vh' }}>
      <style type="text/css">{fonts}</style>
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
