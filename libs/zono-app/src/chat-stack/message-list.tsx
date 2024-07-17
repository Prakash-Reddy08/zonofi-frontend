import { FlashList } from '@shopify/flash-list/src';
import { MessageActionKeys, useMessageListCore } from '@zonofi/pubnub-common';
import { isEmpty, throttle } from 'lodash';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { MessageEnvelope } from '@zonofi/seller-rtk-store';
import { DisplayMessage } from './display-message';
import { Strings } from '../constants';
import { WelcomeMessage } from './welcome-message';
import { displayDateTime } from '@zonofi/common';
import { groupMessagesByDay } from '@zonofi/chats-native';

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
    setInitMessagesLoaded,
    isThread,
    addReaction,
    removeReaction,
    paginationEnd,
  } = useMessageListCore({ isZoey: false });

  const [loadMore, setLoadMore] = useState(false);
  const flatlistRef =
    React.useRef<FlashList<(string | MessageEnvelope)[]>>(null);
  const listHeight = React.useRef(0);
  const currentChannelInitMessagesLoaded = initMessagesLoaded[channel];

  async function fetchMoreHistory() {
    await fetchHistory();
    setLoadMore(false);
  }

  const scrollToBottom = useCallback(() => {
    setScrolledBottom(true);
    flatlistRef.current.scrollToOffset({ offset: 0 });
  }, [setScrolledBottom]);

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

  useEffect(() => {
    if (!scrolledBottom) return;
    if (prevMessages?.length !== messages.length) scrollToBottom();
  }, [messages?.length, prevMessages?.length, scrolledBottom]);

  const handleScrollBottom = throttle(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const scrolledBottom = event.nativeEvent.contentOffset.y < 30;
      if (scrolledBottom) setUnreadMessages(0);
      setScrolledBottom(scrolledBottom);
    },
    500
  );

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      event.persist();
      handleScrollBottom(event);
    },
    [handleScrollBottom]
  );

  const renderItem = ({ item }) => {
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
    <>
      {messages.length > 0 && unreadMessages > 0 && (
        <Pressable style={style.unread} onPress={scrollToBottom}>
          <Text style={style.unreadText}>
            {unreadMessages} new message{unreadMessages > 1 ? 's' : ''}
          </Text>
        </Pressable>
      )}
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
        keyboardShouldPersistTaps={'handled'}
        ListEmptyComponent={ListEmptyComponent}
        ListFooterComponent={
          loadMore ? (
            <ActivityIndicator
              size="large"
              color={colors['lightTheme'].darkGrey}
            />
          ) : null
        }
        onScroll={handleScroll}
        onContentSizeChange={(_, contentHeight) => {
          if (
            contentHeight <= listHeight.current &&
            !paginationEnd &&
            !currentChannelInitMessagesLoaded
          ) {
            if (!fetchingMessages) fetchHistory();
          } else {
            setInitMessagesLoaded((curr) => ({ ...curr, [channel]: true }));
          }
        }}
        onLayout={(ev) => {
          listHeight.current = ev.nativeEvent.layout.height;
        }}
      />
    </>
  );
};

const style = StyleSheet.create({
  unread: {
    alignSelf: 'center',
    backgroundColor: colors['lightTheme'].grey90Opacity,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    position: 'absolute',
    top: 20,
    zIndex: 10,
  },
  unreadText: {
    color: colors['lightTheme'].white,
    fontSize: 13,
  },
});
