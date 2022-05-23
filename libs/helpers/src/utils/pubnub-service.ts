import { getUserData, store } from "@zonofi/store";
import { usePubNub } from "pubnub-react";
import { useState, useEffect } from "react";
import { RewardNotification } from "../../../store/src/lib/user-auth/userAuth.interface";

export function usePubNubService() {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());
  const [rewardNotification, setRewardNotification] = useState<
    RewardNotification
  >();

  useEffect(() => {
    try {
      const listener = {
        message: (event: any) => {
          console.warn(event, "pubNubEvent");
          if (event.message.pn_gcm.android.data)
            setRewardNotification(event.message.pn_gcm.android.data);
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
      console.warn(error, "pubNubServiceError");
      return;
    }
  }, []);

  return [rewardNotification];
}
