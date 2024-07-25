import React, { useRef, useState } from 'react';
import { MessageActions } from '../message-actions';
import {
  AvatarVariant,
  MessageItemProps,
  useGetMessageData,
} from '../../common';
import { MessageTemplate } from '../message-template';
import { Avatar } from '../avatar';
import { Pressable, Vibration, View, StyleSheet } from 'react-native';
import { conversationStyles } from '../styles';
import { theme } from '@zonofi/common';

interface Position {
  x: number;
  y: number;
}

export const MessageItemView: React.FC<MessageItemProps> = ({
  envelope,
  isAppChannel,
}) => {
  const ref = useRef<View>(null);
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
  } = useGetMessageData(envelope);

  if (deleted) return null;

  return (
    <Pressable
      ref={ref}
      style={[
        conversationStyles.flexRowAlEnd,
        styles.root,
        styles[`${variant}Root`],
        showActions && styles.shadow,
      ]}
      onLongPress={onLongPress}
    >
      {isIssue && <View style={[styles.issueMarker]} />}
      <View
        style={[conversationStyles.flexRowAlEnd]}
        onLayout={(e) => {
          setItemWidth(e.nativeEvent.layout.width);
        }}
      >
        {!isIssue && variant === 'receiver' && (
          <Avatar
            id={userId}
            title={userName}
            variant={avatarVariant as AvatarVariant}
            size="mini"
          />
        )}
        <MessageTemplate envelope={envelope} onLongPress={onLongPress} />
      </View>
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
    marginVertical: 8,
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
});

export const MessageItem = React.memo(MessageItemView);
