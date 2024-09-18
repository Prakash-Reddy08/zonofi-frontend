import React, { useEffect, useRef, useState } from 'react';
import { MessageActions } from '../message-actions';
import {
  AvatarVariant,
  chatStyles,
  MessageItemProps,
  useGetMessageData,
  useGetTotalMessageCount,
} from '../../common';
import { MessageTemplate } from '../message-template';
import { Avatar } from '../avatar';
import {
  Pressable,
  Vibration,
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Text } from '../text';
import { conversationStyles } from '../styles';
import { displayDateTime, MessageType, theme } from '@zonofi/common';
import { isUndefined } from 'lodash';
import Icon from 'react-native-easy-icon';
import { ChannelUpdateMessage } from './channel-update-message';

interface Position {
  x: number;
  y: number;
}

export const MessageItemView: React.FC<MessageItemProps> = ({
  envelope,
  isAppChannel,
  navigateToIssueThread,
  scrollToItem,
}) => {
  const {
    chat: { message: msgTheme },
  } = theme;
  const ref = useRef<View>(null);
  const { messageCount, getMessageCount } = useGetTotalMessageCount();
  const [itemWidth, setItemWidth] = useState(0);
  const [position, setPosition] = useState<Position>({
    y: 0,
    x: 0,
  });

  const [showActions, setShowActions] = useState(false);

  const onShowActions = () => setShowActions(true);
  const onHideActions = () => setShowActions(false);

  const updatePosition = () => {
    if (ref.current) {
      ref.current.measure((_x, _y, _width, _height, pageX, pageY) => {
        setPosition({
          x: pageX + itemWidth,
          y: pageY,
        });
      });
    }
  };

  const onLongPress = () => {
    if (!isAppChannel && !isIssue && msgActions.length > 0) {
      updatePosition();
      Vibration.vibrate(200);
      setTimeout(() => onShowActions(), 10);
    }
  };

  const {
    deleted,
    variant,
    isIssue,
    msgActions,
    userId,
    userName,
    avatarVariant,
    actionsLoading,
    connectedThread,
    msgType,
    text = '',
    msgTime,
  } = useGetMessageData(envelope);

  useEffect(() => {
    if (connectedThread) {
      const { threadId, timetoken } = connectedThread;
      getMessageCount(threadId, timetoken);
    }
  }, [connectedThread]);

  if (deleted) return null;

  if (msgType === MessageType.CHANNEL_UPDATE) {
    return <ChannelUpdateMessage text={text} updateTime={msgTime} />;
  }

  return (
    <Pressable
      ref={ref}
      style={[
        variant === 'sender'
          ? conversationStyles.flexColumnAlEnd
          : conversationStyles.flexColumnAlStart,
        styles.root,
      ]}
      onLongPress={onLongPress}
    >
      <View
        style={[
          conversationStyles.flexRowAlEnd,
          styles[`${variant}Root`],
          showActions && styles.shadow,
        ]}
        onLayout={(e) => {
          setItemWidth(e.nativeEvent.layout.width);
        }}
      >
        {isIssue && <View style={[styles.issueMarker]} />}
        {!isIssue && variant === 'receiver' && (
          <Avatar
            id={userId}
            title={userName}
            variant={avatarVariant as AvatarVariant}
            size="mini"
          />
        )}
        <MessageTemplate
          envelope={envelope}
          onLongPress={onLongPress}
          scrollToItem={scrollToItem}
        />
      </View>
      {!isUndefined(connectedThread) && (
        <TouchableOpacity
          onPress={() => navigateToIssueThread(connectedThread?.threadId || '')}
          style={[
            { backgroundColor: msgTheme.background[variant] },
            styles.issueThread,
          ]}
        >
          <Text style={[chatStyles.fontRegular10Secondary]}>
            <Text
              style={[
                chatStyles.fontSemiBold10Highlight,
                { letterSpacing: -0.14 },
              ]}
            >
              {`${messageCount} replies `}
            </Text>
            {` Last reply ${displayDateTime(
              connectedThread?.latestMessageTimeToken || '0'
            )}`}
          </Text>
          <Icon
            type={'octicon'}
            name={'link-external'}
            size={12}
            color={theme.text.highlight}
          />
        </TouchableOpacity>
      )}
      {!isAppChannel && !isIssue && (
        <MessageActions
          show={showActions || actionsLoading}
          onClose={onHideActions}
          posX={position.x}
          posY={position.y}
          actions={msgActions}
          variant={variant}
        />
      )}
    </Pressable>
  );
};

export const styles = StyleSheet.create({
  root: {
    marginVertical: 4,
    gap: 2,
  },
  senderRoot: { justifyContent: 'flex-end' },
  receiverRoot: { justifyContent: 'flex-start' },
  shadow: {
    borderRadius: 4,
    backgroundColor: `${theme.text.secondary}33`,
  },
  issueMarker: {
    borderLeftWidth: 3,
    borderTopWidth: 3,
    borderTopLeftRadius: 20,
    height: 50,
    width: 30,
    margin: 5,
    borderColor: theme.text.secondary,
  },
  viewThread: {
    minWidth: 180,
    padding: 4,
  },
  senderViewThread: {
    paddingLeft: 8,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  receiverViewThread: {
    paddingRight: 8,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  issueThread: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    width: 250,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export const MessageItem = React.memo(MessageItemView);
