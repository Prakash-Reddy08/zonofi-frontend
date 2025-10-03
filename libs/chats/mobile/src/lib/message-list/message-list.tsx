import React, { useCallback, useEffect, useState } from 'react';
import { EmptyConversationView } from './empty-conversation-view';
import { UnreadCountBubble } from './unread-count-bubble';
import { isEmpty, throttle } from 'lodash';
import {
  chatStyles,
  MessageListProps,
  useMessageListCore,
} from '@zonofi/chats-common';
import { FlashList } from '@shopify/flash-list/src';
import { displayDateTime, MessageEnvelope, theme } from '@zonofi/common';
import {
  View,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { Text } from '../text';
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import { msgListStyles } from './styles';
import { MessageItem } from '../message-item';
import {
  getCurrentChannel,
  getShowLoader,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { ActivityIndicator } from 'react-native-paper';

export const MessageList: React.FC<MessageListProps> = ({
  isAppChannel,
  navigateToIssueThread,
  channelId: subChannelId,
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const channelId = subChannelId || channel?.id || '';
  const customerId = subChannelId ? undefined : channel?.customerId;
  const loggedInUserType = useGetLoggedInUserType();
  const includeInternalNotes = loggedInUserType !== 'distributor';

  const {
    prevChannelId,
    scrolledBottom,
    setScrolledBottom,
    unreadMessages,
    setUnreadMessages,
    groupedMessages,
    initMessagesLoaded,
    fetchHistory,
    fetchingMessages,
    hasNewMessages,
    goToBottom,
    toBottom,
  } = useMessageListCore({
    channelId,
    customerId,
    includeInternalNotes,
  });

  const flatlistRef =
    React.useRef<FlashList<(string | MessageEnvelope)[]>>(null);
  const [loadMore, setLoadMore] = useState(false);
  const showLoader = useAppSelector(getShowLoader);

  useEffect(() => {
    async function fetchMoreHistory() {
      await fetchHistory();
      setLoadMore(false);
    }

    if (!loadMore || !initMessagesLoaded[channelId]) return;
    fetchMoreHistory();
  }, [initMessagesLoaded, channelId, loadMore]);

  const scrollToItem = (msgId: string) => {
    const index = groupedMessages.findIndex(
      (item) => typeof item !== 'string' && item.message._id === msgId
    );
    if (index !== -1) {
      flatlistRef.current?.scrollToIndex({ animated: true, index });
    }
  };

  const scrollToBottom = () => {
    if (!flatlistRef.current) return;
    flatlistRef.current?.scrollToOffset({ offset: 0 });
    toBottom();
  };

  const renderItem = ({ item }: { item: MessageEnvelope | string }) => {
    if (typeof item === 'string') {
      // Rendering header
      return (
        <View
          style={[
            conversationStyles.flexRowAlCenterJcCenter,
            msgListStyles.dateContainer,
          ]}
          key={item}
        >
          <Text
            style={[
              msgListStyles.dateSeparator,
              chatStyles.fontMedium16Secondary,
            ]}
          >
            {displayDateTime(item || '0', 'date')}
          </Text>
        </View>
      );
    } else {
      // Render item (both regular messages and internal notes)
      return (
        <MessageItem
          key={item.timetoken}
          isAppChannel={isAppChannel}
          envelope={item}
          navigateToIssueThread={navigateToIssueThread}
          scrollToItem={scrollToItem}
          channelId={channelId}
        />
      );
    }
  };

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

  useEffect(() => {
    if (goToBottom) scrollToBottom();
    if (!scrolledBottom) return;
    if (hasNewMessages) scrollToBottom();
  }, [channelId, goToBottom, hasNewMessages, prevChannelId, scrolledBottom]);

  return (
    <>
      <UnreadCountBubble
        unreadMessages={unreadMessages}
        scrollToBottom={scrollToBottom}
      />
      {!fetchingMessages && isEmpty(groupedMessages) ? (
        <EmptyConversationView />
      ) : fetchingMessages && isEmpty(groupedMessages) ? (
        <View
          style={[
            conversationStyles.flex1,
            conversationStyles.flexColumnAlCenterJcCenter,
          ]}
        >
          <Text
            style={[chatStyles.fontSemiBold16, { color: theme.text.secondary }]}
          >
            {'Messages loading...'}
          </Text>
          <ActivityIndicator
            size={'small'}
            color={theme.text.secondary}
            style={{ marginTop: 10 }}
          />
        </View>
      ) : (
        <View style={conversationStyles.flex1}>
          {showLoader && (
            <View style={styles.loaderStyle}>
              <ActivityIndicator size="large" color={theme.text.highlight} />
            </View>
          )}
          <FlashList
            ref={flatlistRef}
            data={groupedMessages}
            renderItem={renderItem}
            getItemType={(item) => {
              return typeof item === 'string' ? 'sectionHeader' : 'row';
            }}
            contentContainerStyle={styles.list}
            inverted={isEmpty(groupedMessages) ? false : true}
            estimatedItemSize={300}
            onEndReached={() => {
              setLoadMore(true);
            }}
            keyExtractor={(item, index) =>
              typeof item === 'string'
                ? index.toString()
                : String(item.timetoken)
            }
            onEndReachedThreshold={0.6}
            keyboardShouldPersistTaps={'handled'}
            onScroll={handleScroll}
            ListFooterComponent={
              loadMore ? (
                <ActivityIndicator
                  size="small"
                  color={theme.text.highlight}
                  style={{ marginVertical: 5 }}
                />
              ) : null
            }
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  list: { paddingHorizontal: 4 },
  loaderContainer: {},
  loaderStyle: {
    position: 'absolute',
    top: ACTUAL_WIDTH / 2,
    left: 0,
    right: 0,
    zIndex: 1,
  },
});
