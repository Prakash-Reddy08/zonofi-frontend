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
import { Alert } from 'react-native';
import { Button } from 'react-native';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors['lightTheme'].primary,
  },
};

const App = () => {
  Alert.alert(Updates.channel, 'CHANNEL_NAME');
  const runTypeMessage = Updates.isEmbeddedLaunch
    ? 'This app is running from built-in code'
    : 'This app is running an update';
  Alert.alert(runTypeMessage);

  async function onFetchUpdateAsync() {
    try {
      const update = await Updates.checkForUpdateAsync();
      Alert.alert(
        `${update.manifest.runtimeVersion} is update avialbale ${update.isAvailable}`
      );
      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        await Updates.reloadAsync();
      }
    } catch (error) {
      // You can also add an alert() to see the error message in case of an error when fetching updates.
      Alert.alert(
        `Error fetching latest Expo update: ${JSON.stringify(error)}`
      );
    }
  }

  const os = () => {
    Updates.checkForUpdateAsync().then((val) => {
      Alert.alert(`${val.isAvailable}`);
    });
    onFetchUpdateAsync();
  };

  return (
    <Provider store={store}>
      <Button title="TRIGGER" onPress={os} />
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
