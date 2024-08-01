import React, { useState } from 'react';
import { EmptyConversationView } from './empty-conversation-view';
import { UnreadCountBubble } from './unread-count-bubble';
import { isEmpty } from 'lodash';
import { chatStyles, MessageListProps, useMessageListCore } from '../../common';
import { FlashList } from '@shopify/flash-list/src';
import { displayDateTime, MessageEnvelope } from '@zonofi/common';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { conversationStyles } from '../styles';
import { msgListStyles } from './styles';
import { MessageItem } from '../message-item';
import { getShowLoader, useAppSelector } from '@zonofi/seller-rtk-store';

export const MessageList: React.FC<MessageListProps> = ({
  isAppChannel,
  navigateToIssueThread,
}) => {
  const {
    setScrolledBottom,
    setUnreadMessages,
    unreadMessages,
    messages,
    channelId,
    initMessagesLoaded,
    fetchHistory,
    fetchingMessages,
  } = useMessageListCore({ isZoey: false });

  const flatlistRef =
    React.useRef<FlashList<(string | MessageEnvelope)[]>>(null);
  const [loadMore, setLoadMore] = useState(false);
  const showLoader = useAppSelector(getShowLoader);

  const groupedMessages: (string | MessageEnvelope)[] = Object.entries(
    messages
  ).reduce((acc: (string | MessageEnvelope)[], [k, v]) => {
    acc.push(...v);
    acc.push(k);
    return acc;
  }, []);

  const scrollToItem = (msgId: string) => {
    const index = groupedMessages.findIndex(
      (item) => typeof item !== 'string' && item.message._id === msgId
    );
    console.log('scrollToItem', msgId, index);
    if (index !== -1) {
      flatlistRef.current?.scrollToIndex({ animated: true, index });
    }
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
      // Render item
      return (
        <MessageItem
          isAppChannel={isAppChannel}
          envelope={item}
          navigateToIssueThread={navigateToIssueThread}
          scrollToItem={scrollToItem}
        />
      );
    }
  };

  return (
    <>
      <UnreadCountBubble
        unreadMessages={0}
        scrollToBottom={function (): void {
          throw new Error('Function not implemented.');
        }}
      />
      {!fetchingMessages && isEmpty(messages) ? (
        <EmptyConversationView />
      ) : (
        <View style={conversationStyles.flex1}>
          {showLoader && (
            <View style={conversationStyles.loaderStyle}>
              <ActivityIndicator size="large" color="grey" />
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
            inverted={fetchingMessages || isEmpty(messages) ? false : true}
            estimatedItemSize={300}
            keyExtractor={(_, index) => index.toString()}
            onEndReached={() => {
              fetchingMessages && isEmpty(messages)
                ? setLoadMore(false)
                : setLoadMore(true);
            }}
            keyboardShouldPersistTaps={'handled'}
            // ListEmptyComponent={ListEmptyComponent}
            // ListFooterComponent={
            //   loadMore ? (
            //     <ActivityIndicator size="large" color={colors.textSecondary} />
            //   ) : null
            // }
            // onScroll={handleScroll}
            // onContentSizeChange={(_, contentHeight) => {
            //   if (
            //     contentHeight <= listHeight.current &&
            //     !paginationEnd &&
            //     !currentChannelInitMessagesLoaded
            //   ) {
            //     if (!fetchingMessages) fetchHistory();
            //   } else {
            //     setInitMessagesLoaded((curr) => ({ ...curr, [channel]: true }));
            //   }
            // }}
            // onLayout={(ev) => {
            //   listHeight.current = ev.nativeEvent.layout.height;
            // }}
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  list: { paddingHorizontal: 4 },
});
