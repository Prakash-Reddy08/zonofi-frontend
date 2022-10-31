import {
  getUserData,
  store,
  RewardNotification,
} from '@zonofi/zono-money-store';
import { usePubNub } from 'pubnub-react';
import { useState, useEffect } from 'react';

export const usePubNubService = (userId: string) => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());

  useEffect(() => {
    try {
      const listener = {
        message: (event: any) => {
          console.error(event, 'eventeventevent');
          if (event.message.type === 'ChatMessage') {
            console.log(event, 'eventeventevent');
            processChatMessages(event.message);
          }
        },
      };
      const channelGroup = `${userId}_CGD`;
      const inboundChannel = `${userId}_inbound_v1`;
      console.error(inboundChannel, 'inboundChannel');
      //pubNub.setUUID(userId);
      pubNub.subscribe({
        channels: [`${user.id}_zonofi_alerts`, inboundChannel],
        channelGroups: [channelGroup],
        withPresence: true,
      });

      // Add the listener to pubNub instance and subscribe to `chat` channel.
      pubNub.addListener(listener);

      // We need to return a function that will handle un subscription on unmount
      return () => {
        // pubNub.removeListener(listener);
        // pubNub.unsubscribeAll();
      };
    } catch (error) {
      console.log('errorerror', error);
      //@ts-ignore
      return;
    }
  }, [pubNub]);
};

const processChatMessages = (message: any) => {
  const parsedMessage = JSON.parse(message.entity);
  if (parsedMessage?.messageType === 'TMLN') {
  }
};
