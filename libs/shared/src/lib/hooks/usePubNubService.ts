import { addEvent } from '@zonofi/seller-rtk-store';
import { getUserData, store } from '@zonofi/zono-money-store';
import { usePubNub } from 'pubnub-react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

export const usePubNubService = (userId: string) => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());
  const dispatch = useDispatch();

  useEffect(() => {
    try {
      const listener = {
        message: (event: any) => {
          if (event.message.type === 'ChatMessage') {
            processChatMessages(event.message);
          }
        },
      };
      const channelGroup = `${userId}_CGD`;
      const inboundChannel = `${userId}_inbound_v1`;
      pubNub.subscribe({
        channels: [`${user.id}_zonofi_alerts`, inboundChannel],
        channelGroups: [channelGroup],
        withPresence: true,
      });

      // Add the listener to pubNub instance and subscribe to `chat` channel.
      pubNub.addListener(listener);

      // We need to return a function that will handle un subscription on unmount
      return () => {
        pubNub.removeListener(listener);
        pubNub.unsubscribeAll();
      };
    } catch (error) {
      //@ts-ignore
      return;
    }
  }, [pubNub]);

  const processChatMessages = (message: any) => {
    if (message?.entity?.messageType === 'TMLN') {
      dispatch(addEvent(message?.entity?.data));
    }
  };
};
