import React from 'react';
import PubNub from 'pubnub';
import { Provider as ReduxProvider } from 'react-redux';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import { usePubnubListener } from '@zonofi/chats-common/hooks/pubnub-listener';
import { PubNubProvider } from 'pubnub-react';
import { MobileWhatsappSimulator } from '../screens/simulator/campaign-jtbd-whatsapp/mobile-whatsapp-simulator/mobile-whatsapp-simulator';

// Import the store from seller-rtk-store
import { store as originalStore } from '@zonofi/seller-rtk-store';

function AppContent() {
  usePubnubListener();

  return (
    <MobileWhatsappSimulator
      changeToZonoMoneySimulator={() => {}}
      navigateToLaunchScreen={() => {}}
      navigateToRetrainScreen={() => {}}
      noFrame={true}
      openConfirmationModal={() => {}}
      showErrorStrip={false}
      viewSampleFile={() => {}}
    />
  );
}

function App() {
  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: 'c5d0a932-027b-4e46-a6ac-88975cc51e60',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });

  return (
    <ReduxProvider store={originalStore}>
      <PubNubProvider client={pubnub}>
        <AppContent />
      </PubNubProvider>
    </ReduxProvider>
  );
}

export default App;
