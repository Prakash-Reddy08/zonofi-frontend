import { CampaignJTBDWhatsappSimulatorScreen } from '../screens/campaign-simulator/campaign-simulator';
import React from 'react';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import { usePubnubListener } from '@zonofi/chats-common';

function AppContent() {
  usePubnubListener();
  return (
    <div>
      <CampaignJTBDWhatsappSimulatorScreen />
    </div>
  );
}

export function App() {
  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: 'unknown-web-user',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });

  return (
    <PubNubProvider client={pubnub}>
      <AppContent />
    </PubNubProvider>
  );
}

export default App;
