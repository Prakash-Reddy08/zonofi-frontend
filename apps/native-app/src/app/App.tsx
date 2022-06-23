import React from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { RootNavigator } from "../navigation";
import { store, persistor } from "@zonofi/store";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import PubNub from "pubnub";
import { PubNubProvider } from "pubnub-react";
import { getConfigValue } from "@zonofi/helpers";
import { ToastComponent } from "@zonofi/design-system";

const App = () => {
  const pubNubClient = new PubNub({
    publishKey: getConfigValue("PUBNUB_PUBLISH_KEY"),
    subscribeKey: getConfigValue("PUBNUB_SUBSCRIBE_KEY"),
    uuid: PubNub.generateUUID(),
  });

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <BottomSheetModalProvider>
            <PubNubProvider client={pubNubClient}>
              <RootNavigator />
            </PubNubProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
        <ToastComponent/>
      </PersistGate>
    </Provider>
  );
};

export default App;
