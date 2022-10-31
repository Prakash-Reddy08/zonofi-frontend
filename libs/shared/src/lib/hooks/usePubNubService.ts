import {
  getUserData,
  store,
  RewardNotification,
} from '@zonofi/zono-money-store';
import { usePubNub } from 'pubnub-react';
import { useState, useEffect } from 'react';

export const usePubNubService = () => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());

  useEffect(() => {
    try {
      const listener = {
        message: (event: any) => {
          if (event.message.type === 'ChatMessage') {
            processChatMessages(event.message);
          }
        },
      };
      // Add the listener to pubNub instance and subscribe to `chat` channel.
      pubNub.addListener(listener);
      pubNub.subscribe({ channels: [`${user.id}_zonofi_alerts`] });

      // We need to return a function that will handle un subscription on unmount
      return () => {
        pubNub.removeListener(listener);
        pubNub.unsubscribeAll();
      };
    } catch (error) {
      //@ts-ignore
      return;
    }
  }, []);
};

const processChatMessages = (message: any) => {
  const parsedMessage = JSON.parse(message.entity);
  if (parsedMessage?.messageType === 'TMLN') {
  }
};
