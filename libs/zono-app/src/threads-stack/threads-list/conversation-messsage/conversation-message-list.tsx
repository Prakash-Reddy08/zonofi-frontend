import React from 'react';
import { View } from 'react-native';
import { ConversationMessage } from '@zonofi/seller-rtk-store';
import { ListShimmerLoader } from '../../../common';
import { ConversationMessageCard } from './conversation-message-card';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';

interface ConversationMessageListProps {
  messages: ConversationMessage[];
  loading?: boolean;
  channelId?: string;
}

export const ConversationMessageList: React.FC<
  ConversationMessageListProps
> = ({ messages, loading, channelId }) => {
  return (
    <View>
      {loading ? (
        <ListShimmerLoader
          height={ACTUAL_HEIGHT * 0.2}
          width={ACTUAL_WIDTH * 0.94}
        />
      ) : (
        messages.map(
          (
            {
              isInternalNote,
              pubnubMessage,
              timetoken,
              stats,
              message,
              isWidgetChat,
            },
            index
          ) => (
            <ConversationMessageCard
              key={`${timetoken}-${index}`}
              pubnubMessage={pubnubMessage}
              timetoken={timetoken}
              stats={stats}
              channelId={channelId}
              isInternalNote={isInternalNote}
              isWidgetChat={isWidgetChat}
              message={message}
            />
          )
        )
      )}
    </View>
  );
};
