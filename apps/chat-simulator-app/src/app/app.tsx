import { CampaignJTBDWhatsappSimulatorScreen } from '../screens/campaign-simulator/campaign-simulator';
import React, { useEffect } from 'react';
// import PubNub from 'pubnub';
// import { PubNubProvider } from 'pubnub-react';
// import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
// import { usePubnubListener } from '@zonofi/chats-common/hooks/pubnub-listener';
// import { useLazyGetUserChannelGroupsQuery } from '@zonofi/seller-rtk-store';

function AppContent() {
  // const workspaceId = 'c788d34f-97ff-4420-a3da-89ce2b23f1ec';
  // const [getUserChannelGroups] = useLazyGetUserChannelGroupsQuery();
  // usePubnubListener();

  // useEffect(() => {
  //   getUserChannelGroups({ sellerWorkspaceId: workspaceId });
  // }, []);

  return <h1>This is Chat Simulator App</h1>;

  // return <CampaignJTBDWhatsappSimulatorScreen />;
}

function App() {
  // const pubnub = new PubNub({
  //   publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
  //   subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
  //   secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
  //   userId: 'c5d0a932-027b-4e46-a6ac-88975cc51e60',
  //   suppressLeaveEvents: true,
  //   // logVerbosity: true,
  // });

  return (
    // <PubNubProvider client={pubnub}>
    <AppContent />
    // </PubNubProvider>
  );
}

export default App;
