// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { getUserData, RewardNotification, store } from '@zonofi/store';

import { usePubNub } from 'pubnub-react';

import { useEffect } from 'react';

export function usePubNubService() {
  const pubNub = usePubNub();

  const user = getUserData(store.getState());
  let message: RewardNotification | undefined;

  useEffect(() => {
    const listener = {
      message: (event: any) => {
        message = event.message;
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
  }, []);

  return message;
}
