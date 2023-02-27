import React, { useEffect, Suspense  }  from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { Home } from '@zonofi/seller-components';
import { Provider as PaperProvider } from 'react-native-paper';
import { Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb, bugsnagService } from '@zonofi/seller-helpers';
import { ZonoDarkTheme } from '@zonofi/seller-styles';
import { Provider as ReduxProvider } from 'react-redux';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaView } from 'react-native';
import { ToastComponent } from '@zonofi/seller-components';
import { SharedDataProvider } from '@zonofi/shared';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import fonts from 'libs/seller/styles/src/lib/fonts/fonts';
const entireScreenWidth = Dimensions.get('window').width;
const rem = !isWeb() ? entireScreenWidth / 411 : 1;
EStyleSheet.build({
  $rem: rem,
});

window.onerror = (msg, url, lineNo, columnNo, error) => {
  console.log(error);
  bugsnagService.notify({
    error,
  });
};


export const SampleScreen = () => {
    const { width, height } = Dimensions.get('window');
    console.log('dim', width, height);
    let isIpad = false;
    if (width < 1024) {
        isIpad = true;
    }

    return (
        <LinearGradient
            colors={['#21222b', '#000000']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 1.0, x: 0.0 }}
            style={{
                flex: 1,
                flexDirection: 'row',
            }}
        >
        <SharedDataProvider>
        <Suspense fallback={null}>
        <SafeAreaView
          style={{
            height: isWeb() ? '100vh' : '100%',
            width: isWeb() ? '94.5vw' : '100%',
          }}
        >
          <style type="text/css">{fonts}</style>

          <ReduxProvider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <PaperProvider theme={ZonoDarkTheme}>
                <Home />
              </PaperProvider>
              <ToastComponent />
            </PersistGate>
          </ReduxProvider>
        </SafeAreaView>
      </Suspense>
    </SharedDataProvider>
    </LinearGradient>
    );
};

export default SampleScreen