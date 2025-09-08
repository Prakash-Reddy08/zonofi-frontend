import React from 'react';
import { MobileWhatsappSimulator } from '@zonofi/simulator';
import { PubNubProvider } from 'pubnub-react';
import Pubnub from 'pubnub';
import { getConfigValue } from '@zonofi/common';

export const Simulator: React.FC = () => {
  const pubnub = new Pubnub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: 'c5d0a932-027b-4e46-a6ac-88975cc51e60',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });
  return (
    <PubNubProvider client={pubnub}>
      <h1>New Chat App</h1>
      <MobileWhatsappSimulator />
    </PubNubProvider>
  );
};
