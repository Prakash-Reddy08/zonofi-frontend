import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
  TypingIndicator,
} from '@zonofi/communication-chats-stack';
import {
  getCurrentChannel,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import emojiData from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { ChannelDetailsTabs } from '@zonofi/shared';
import { usePubNub } from 'pubnub-react';

interface ConversationProps {
  openDetailsDrawer: (val: ChannelDetailsTabs) => void;
  addCustomerModal: () => void;
}

export const Conversation: React.FC<ConversationProps> = ({
  addCustomerModal,
  openDetailsDrawer,
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  const user = useAppSelector(getUserData);

  //will change the place
  const pubnub = usePubNub();
  React.useEffect(() => {
    if (currentChannel?.id) {
      pubnub.objects.setMemberships({
        uuid: pubnub.getUUID(),
        channels: [
          {
            id: currentChannel?.id,
            custom: {
              last_message_time_token: Date.now() * 1000,
              username: user?.email + user?.lastName,
            },
          },
        ],
      });
    }
  }, [currentChannel]);

  return (
    <Chat
      theme="light"
      currentChannel={currentChannel?.id}
      channels={[currentChannel?.id]}
    >
      <ChatHeader openDetailsDrawer={openDetailsDrawer} />
      <MessageList fetchMessages={25} addCustomerModal={addCustomerModal} />
      <TypingIndicator />
      {!['principal', 'app']?.includes(currentChannel?.type) && (
        <MessageInput
          senderInfo={true}
          emojiPicker={<Picker data={emojiData} />}
        />
      )}
    </Chat>
  );
};
