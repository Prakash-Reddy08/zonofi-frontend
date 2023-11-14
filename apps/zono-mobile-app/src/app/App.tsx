import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
// import { persistor, store } from '@zonofi/seller-rtk-store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
// import { ToastComponent } from '@zonofi/seller-design-system';
// import { getConfigValue } from '@zonofi/shared';
import _ from 'lodash';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { store } from '@zonofi/seller-rtk-store';
import { SplashScreen } from './SplashScreen';
import { colors } from '@zonofi/zono-app';
import * as Updates from 'expo-updates';
import { Button, Text } from 'react-native';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors['lightTheme'].primary,
  },
};

const App = () => {
  const runTypeMessage = Updates.isEmbeddedLaunch
    ? 'This app is running from built-in code'
    : 'This app is running an update';

  async function onFetchUpdateAsync() {
    try {
      const update = await Updates.checkForUpdateAsync();
      alert(`Update is ${update.isAvailable}`);
      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        await Updates.reloadAsync();
      }
    } catch (error) {
      // You can also add an alert() to see the error message in case of an error when fetching updates.
      alert(`Error fetching latest Expo update: ${error}`);
    }
  }
  return (
    <Provider store={store}>
      <Text>{`${runTypeMessage} with an update`}</Text>
      <Button title="Fetch update" onPress={onFetchUpdateAsync} />
      {/* <PersistGate loading={null} persistor={persistor}> */}
      <GestureHandlerRootView style={{ flex: 1 }}>
        <ThemeProvider theme={theme}>
          {/* <PubNubProvider client={pubNubClient}> */}
          <SplashScreen />
          <RootNavigator />

          {/* </PubNubProvider> */}
        </ThemeProvider>
      </GestureHandlerRootView>
      {/* </PersistGate> */}
    </Provider>
  );
};

export default App;
