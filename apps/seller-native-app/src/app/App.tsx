import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import { sellerPersistor, sellerStore } from '@zonofi/seller-rtk-store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { colors } from '@zonofi/field-collection-design-system';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { ToastComponent } from '@zonofi/seller-design-system';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.black.color,
  },
};
const App = () => {
  return (
    <Provider store={sellerStore}>
      <PersistGate loading={null} persistor={sellerPersistor}>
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
