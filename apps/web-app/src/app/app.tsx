import React from 'react';
import { Provider } from 'react-redux';
import { persistor, store } from '@zonofi/zono-money-store';
import { PersistGate } from 'redux-persist/integration/react';
import { fonts } from '../fonts';
import { AppNavigator } from '../navigation';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { ToastComponent } from '@zonofi/zono-money-design-system';
import { getConfigValue } from '@zonofi/zono-money-helpers';
import { SafeAreaView } from 'react-native';
import { ThemeContextProvider } from '@zonofi/shared';

function addExternalLib(url: string) {
  const script = document.createElement('script');
  script.src = url;
  script.async = true;
  document.body.appendChild(script);
}

export function App() {
  const pubNubClient = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    uuid: PubNub.generateUUID(),
  });

  React.useEffect(() => {
    const cashfreeUrl = getConfigValue('CASHFREE_SDK_URL');
    if (cashfreeUrl) addExternalLib(cashfreeUrl);
  }, []);

  return (
    <SafeAreaView>
      <style type="text/css">{fonts}</style>
      <Provider store={store}>
        <PubNubProvider client={pubNubClient}>
          <PersistGate loading={null} persistor={persistor}>
            <ThemeContextProvider>
              <AppNavigator />
            </ThemeContextProvider>
          </PersistGate>
        </PubNubProvider>
        <ToastComponent />
      </Provider>
    </SafeAreaView>
  );
}

export default App;
