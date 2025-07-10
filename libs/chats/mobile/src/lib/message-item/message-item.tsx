import { colors, MessageType, theme } from '@zonofi/common';
import React, { useRef } from 'react';
import { Pressable, StyleSheet, Vibration, View } from 'react-native';
import {
  chatStyles,
  isOrderSubTag,
  isPaymentSubTag,
  MessageItemProps,
  useGetMessageData,
  useGetTagActions,
} from '@zonofi/chats-common';
import { MessageActions } from '../message-actions';
import { MessageTemplate } from '../message-template';
import { conversationStyles } from '../styles';
import { ChannelUpdateMessage } from './channel-update-message';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { MessageReactions } from '../message-reactions';
import { MoreActions } from '../message-tags';
import { TouchableEvent } from '../touchable-event';
import { TrackEventType } from '@zonofi/seller-rtk-store';
import { Text } from '../text';

export const MessageItemView: React.FC<MessageItemProps> = ({
  envelope,
  isAppChannel,
  navigateToIssueThread,
  scrollToItem,
}) => {
  const actionsModalRef = useRef<BottomSheetModal>(null);
  const tagActionsModalRef = useRef<BottomSheetModal>(null);

  const onShowActions = () => {
    actionsModalRef.current?.present();
  };
  const onHideActions = () => actionsModalRef.current?.dismiss();

  const onLongPress = () => {
    if (!isAppChannel && !isIssue) {
      Vibration.vibrate(200);
      setTimeout(() => onShowActions(), 10);
    }
  };

  const {
    deleted,
    variant,
    isIssue,
    msgActions,
    connectedThread,
    msgType,
    text = '',
    msgTime,
    reactions,
    channelId,
    subTagValue,
    systemButtons,
  } = useGetMessageData(envelope);

  const isOrderTag = isOrderSubTag(subTagValue || '');
  const isPaymentTag = isPaymentSubTag(subTagValue || '');
  const tagType = isOrderTag ? 'order' : isPaymentTag ? 'payment' : '';

  const { more } = useGetTagActions({ channelId, tagType });

  if (deleted) return null;

  if (msgType === MessageType.CHANNEL_UPDATE) {
    return <ChannelUpdateMessage text={text} updateTime={msgTime} />;
  }

  return (
    <>
      <Pressable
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
            ...(systemButtons.length > 0
              ? [
                  styles.templateContainer,
                  variant === 'receiver'
                    ? { borderBottomLeftRadius: 0 }
                    : { borderBottomRightRadius: 0 },
                ]
              : []),
          ]}
        >
          {isIssue && <View style={[styles.issueMarker]} />}
          <MessageTemplate
            envelope={envelope}
            onLongPress={onLongPress}
            scrollToItem={scrollToItem}
            navigateToIssueThread={(id) =>
              navigateToIssueThread(connectedThread?.threadId || '')
            }
            onMoreActionsPress={() => tagActionsModalRef?.current?.present()}
          />
          <View style={[styles.systemButtonContainer]}>
            {systemButtons.map(
              (
                { text, onPress, color = colors.white, disabled = false },
                index
              ) => {
                return (
                  <TouchableEvent
                    key={index}
                    style={[
                      conversationStyles.flexRowAlCenterJcCenter,
                      styles.systemButton,
                    ]}
                    eventType={
                      text.toLowerCase().replace(/ /g, '_') as TrackEventType
                    }
                    onPress={onPress}
                    disabled={disabled}
                  >
                    <Text
                      style={[
                        chatStyles.fontSemiBold14Highlight,
                        { color: disabled ? theme.text.secondary : color },
                      ]}
                    >
                      {text}
                    </Text>
                  </TouchableEvent>
                );
              }
            )}
          </View>
        </View>
        {reactions.length > 0 && <MessageReactions reactions={reactions} />}
      </Pressable>
      {!isAppChannel && !isIssue && (
        <MessageActions
          ref={actionsModalRef}
          envelope={envelope}
          onClose={onHideActions}
          actions={msgActions}
          variant={variant}
        />
      )}
      <MoreActions
        ref={tagActionsModalRef}
        actions={more}
        onClose={() => tagActionsModalRef?.current?.close()}
      />
    </>
  );
};

export const styles = StyleSheet.create({
  root: {
    marginVertical: 4,
    gap: 2,
    paddingHorizontal: 12,
  },
  templateContainer: {
    backgroundColor: colors.catalinaBlue,
    borderWidth: 1,
    borderColor: colors.catalinaBlue,
    flexDirection: 'column',
    alignItems: 'stretch',
    borderRadius: 12,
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
  systemButtonContainer: {
    paddingVertical: 8,
    paddingHorizontal: 4,
    gap: 8,
  },
  systemButton: {
    padding: 12,
    backgroundColor: colors.textHighlight,
    borderRadius: 4,
  },
});

export const MessageItem = React.memo(MessageItemView);
