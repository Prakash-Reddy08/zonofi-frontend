import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
// import { sellerRTKStore, sellerPersistor } from '@zonofi/seller-store';
import { persistor, store } from '@zonofi/seller-store';

// import {store, persistor} from '@zonofi/store'
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { colors } from '@zonofi/field-collection-design-system';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { ToastComponent } from '@zonofi/zono-money-design-system';
// import { LogBox, StatusBar } from 'react-native';
// import { Strings } from '@zonofi/helpers';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.black.color,
  },
};
const App = () => {
  //console.log(store?.getState(), 'sellerStoresellerStore')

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
      </PersistGate>
      <ToastComponent />
    </Provider>
  );
};

export default App;
