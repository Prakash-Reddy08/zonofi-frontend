import { FlashList } from '@shopify/flash-list/src';
import {
  MessageActionKeys,
  displayDateTime,
  groupMessagesByDay,
  useMessageListCore,
} from '@zonofi/pubnub-common';
import { isEmpty } from 'lodash';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { MessageEnvelope } from '@zonofi/seller-rtk-store';
import { DisplayMessage } from './display-message';
import { Strings } from '../constants';
import { WelcomeMessage } from './welcome-message';

interface MessageListProps {
  onMessageActionPress: Partial<Record<MessageActionKeys, () => void>>;
}

export const MessageList: React.FC<MessageListProps> = ({
  onMessageActionPress,
}) => {
  const {
    channel,
    fetchHistory,
    fetchingMessages,
    messages,
    prevChannel,
    prevMessages,
    pubnub,
    scrolledBottom,
    setScrolledBottom,
    setUnreadMessages,
    unreadMessages,
    initMessagesLoaded,
    isThread,
    addReaction,
    removeReaction,
  } = useMessageListCore({ isZoey: false });

  const [loadMore, setLoadMore] = useState(false);
  const flatlistRef = React.useRef<FlashList<(string | MessageEnvelope)[]>>();
  async function fetchMoreHistory() {
    await fetchHistory();
    setLoadMore(false);
  }

  const onScrollToReplyMessage = React.useCallback((index: number) => {
    flatlistRef.current?.scrollToIndex({ animated: true, index });
  }, []);

  useEffect(() => {
    if (!loadMore || !initMessagesLoaded[channel]) return;
    fetchMoreHistory();
  }, [initMessagesLoaded, channel, loadMore]);

  const groupedMessages: (string | MessageEnvelope)[] = Object.entries(
    groupMessagesByDay(messages)
  ).reduce((acc: (string | MessageEnvelope)[], [k, v]) => {
    acc.push(...v);
    acc.push(k);
    return acc;
  }, []);

  const updateMetaData = async () => {
    if (!isEmpty(channel) && !isEmpty(channel))
      try {
        const response = await pubnub.objects.getMemberships({
          uuid: pubnub.getUUID(),
          filter: `channel.id == "${channel}"`,
          include: { customFields: true },
        });

        const currentMetadata = response.data[0];
        currentMetadata.custom = currentMetadata?.custom || {};
        currentMetadata.custom['last_message_time_token'] = Date.now() + '0000';

        pubnub.objects.setMemberships({
          uuid: pubnub.getUUID(),
          channels: [
            {
              id: channel,
              custom: currentMetadata.custom,
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
  };

  useEffect(() => {
    if (prevChannel !== channel || prevMessages?.length !== messages.length)
      updateMetaData();
  }, [messages?.length, prevMessages?.length]);

  const renderItem = ({ item, index }) => {
    if (typeof item === 'string') {
      // Rendering header
      return (
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.justifyContentCenter,
            globalStyles.mV8,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.pH16,
              globalStyles.pV4,
              globalStyles.borderRd16,
              {
                backgroundColor: colors['lightTheme'].background,
                color: colors['lightTheme'].darkGrey,
              },
            ]}
          >
            {displayDateTime(item || '0', 'date')}
          </Text>
        </View>
      );
    } else {
      // Render item
      return (
        <DisplayMessage
          messageEnvelope={item}
          onScrollToReplyMessage={onScrollToReplyMessage}
          allMessages={groupedMessages}
          onMessageActionPress={onMessageActionPress}
        />
      );
    }
  };

  const ListEmptyComponent = () =>
    fetchingMessages ? (
      <View style={[globalStyles.alCentJcCenter]}>
        <Text
          style={[
            globalStyles.mT16,
            globalStyles.mB10,
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].darkGrey },
          ]}
        >
          {Strings.MESSAGE_LOADING}
        </Text>
        <ActivityIndicator size="large" color={colors['lightTheme'].darkGrey} />
      </View>
    ) : (
      <WelcomeMessage />
    );

  return (
    <FlashList
      ref={flatlistRef}
      data={groupedMessages}
      renderItem={renderItem}
      getItemType={(item) => {
        // To achieve better performance, specify the type based on the item
        return typeof item === 'string' ? 'sectionHeader' : 'row';
      }}
      inverted={fetchingMessages || isEmpty(messages) ? false : true}
      estimatedItemSize={300}
      keyExtractor={(_, index) => index.toString()}
      onEndReached={() => {
        fetchingMessages && isEmpty(messages)
          ? setLoadMore(false)
          : setLoadMore(true);
      }}
      ListEmptyComponent={ListEmptyComponent}
      ListFooterComponent={
        loadMore ? (
          <ActivityIndicator
            size="large"
            color={colors['lightTheme'].darkGrey}
          />
        ) : null
      }
    />
  );
};
