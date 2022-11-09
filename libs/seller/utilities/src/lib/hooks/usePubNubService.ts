/* eslint-disable @nrwl/nx/enforce-module-boundaries */
import { usePubNub } from 'pubnub-react';
import { useDispatch } from 'react-redux';
import { getUserData } from '../../../../rtk-store/src/auth';
import { addEvent } from '../../../../rtk-store/src/events';
import { store } from '../../../../rtk-store/src/root';

export const usePubNubService = () => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());
  const dispatch = useDispatch();

  const listener = {
    message: (event: any) => {
      if (event.message.type === 'ChatMessage') {
        processChatMessages(event.message);
      }
    },
  };
  const addListenersAndSubscribers = () => {
    pubNub.addListener(listener);

    const channelGroup = `${user?.id}_CGD`;
    const inboundChannel = `${user?.id}_inbound_v1`;
    pubNub.subscribe({
      channels: [`${user?.id}_zonofi_alerts`, inboundChannel],
      channelGroups: [channelGroup],
      withPresence: true,
    });
  };

  const removeListenersAndSubscribers = () => {
    pubNub.removeListener(listener);
    pubNub.unsubscribeAll();
  };

  const processChatMessages = (message: any) => {
    if (message?.entity?.messageType === 'TMLN') {
      dispatch(addEvent(message?.entity?.data));
    }
  };
  return {
    addListenersAndSubscribers,
    removeListenersAndSubscribers,
  };
};
