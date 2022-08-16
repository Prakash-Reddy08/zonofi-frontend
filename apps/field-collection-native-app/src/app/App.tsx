import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import { store, persistor } from '@zonofi/store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { colors, ConnectivityComponent } from '@zonofi/field-collection-design-system';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { ToastComponent } from '@zonofi/design-system';
import { LogBox, NativeModules, StatusBar } from 'react-native';
import { Strings } from '@zonofi/helpers';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.black.color,
  },
};

const App = () => {
  LogBox.ignoreLogs([Strings.LOG_BOX_LINEAR_GRADIENT_WARN]);

  React.useEffect(() => {
    NativeModules.InAppUpdate.checkUpdate();
    StatusBar.setBarStyle('light-content', true);
    StatusBar.setBackgroundColor('black', true);
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <BottomSheetModalProvider>
            <ThemeProvider theme={theme}>
              <RootNavigator />
            </ThemeProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
        <ConnectivityComponent/>
      </PersistGate>
      <ToastComponent />
    </Provider>
  );
};

export default App;
