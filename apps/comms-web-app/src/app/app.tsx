import React from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import {
  dispatch,
  getIsUnreadSwitchEnabled,
  getUserData,
  persistor,
  updateChannelListForUnread,
  upsertChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { AppNavigator } from './navigation/app-navigator';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { useChannelMembersAndUnreadMessages } from '@zonofi/communication-components';

function App(): JSX.Element {
  const userId = useAppSelector(getUserData).id;
  const isUnreadSwitchEnabled = useAppSelector(getIsUnreadSwitchEnabled);

  const pubnub = new PubNub({
    publishKey: 'pub-c-03b2a2d2-188f-4eaf-8871-fd9a5c969e3b',
    subscribeKey: 'sub-c-b591f5ea-228c-11eb-bca3-12c13681665f',
    userId: userId,
  });

  //will change the place
  const { channelMetadata, unreadMessages } =
    useChannelMembersAndUnreadMessages(pubnub);

  React.useEffect(() => {
    if (unreadMessages) {
      for (const channelId in unreadMessages) {
        const id = channelId;
        const unReadMessagesCount = unreadMessages[channelId];

        dispatch(upsertChannel({ id, unReadMessagesCount }));
      }
    }
  }, [unreadMessages]);

  pubnub.addListener({
    message: (msg) => {
      const pubnubUUID = pubnub.getUUID();

      if (pubnubUUID !== msg.publisher) {
        pubnub.addMessageAction({
          channel: msg.channel,
          messageTimetoken: msg.timetoken,
          action: { type: 'status', value: 'delivered' },
        });
      }
    },
  });

  return (
    <PersistGate loading={null} persistor={persistor}>
      <PubNubProvider client={pubnub}>
        <AppNavigator />
      </PubNubProvider>
    </PersistGate>
  );
}

export default App;
