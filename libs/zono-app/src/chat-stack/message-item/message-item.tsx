import { getAllChannelsAndThreads, store } from '@zonofi/seller-rtk-store';
import React from 'react';
import { Pressable, View } from 'react-native';
import { Avatar } from '../../common';
import { colors, globalStyles } from '../../styles';
import { isOwnMessage } from '@zonofi/pubnub-common';
import { ActionsTooltip } from '../actions-tooltip';
import { MessageEnvelope } from '@zonofi/common';

interface TooltipPosition {
  x: number;
  y: number;
}

interface MessageItemProps {
  children: JSX.Element;
  envelope: MessageEnvelope;
  replyMessageEnvelope?: MessageEnvelope | undefined;
  onPressReplyMessage: () => void;
  onLongPress: () => void;
  onHideTooltip: () => void;
  onLayoutChange: (e: any) => void;
  showToolTip?: boolean;
  tooltipPosition?: TooltipPosition;
  msgActions?: any;
}

export const MessageItem = React.forwardRef<View, MessageItemProps>(
  (
    {
      children,
      envelope,
      replyMessageEnvelope,
      onPressReplyMessage,
      onLongPress,
      onHideTooltip,
      onLayoutChange,
      showToolTip,
      tooltipPosition,
      msgActions,
    },
    ref
  ) => {
    const { message, channel } = envelope;
    const currentChannel = getAllChannelsAndThreads(store.getState())?.[
      channel
    ];
    const { sId, user } = message;
    const { fName = '-' } = user || {};

    const isOwn = isOwnMessage(sId, currentChannel);
    return (
      <>
        <Pressable
          ref={ref}
          onLayout={(e) => onLayoutChange(e)}
          onLongPress={onLongPress}
          onPress={onPressReplyMessage}
          style={[
            globalStyles.flexRow,
            globalStyles.mV8,
            globalStyles.mH12,
            globalStyles.gap4,
            showToolTip && globalStyles.shadowGrey90Effect,
            showToolTip && {
              backgroundColor: colors['lightTheme'].grey25Opacity,
              borderRadius: 16,
            },
            isOwn
              ? { justifyContent: 'flex-end' }
              : { justifyContent: 'flex-start' },
          ]}
        >
          {!isOwn && fName && (
            <View style={[{ justifyContent: 'flex-end' }]}>
              <Avatar
                title={fName}
                size={30}
                styles={[{ marginLeft: 0 }]}
                labelStyles={[globalStyles.ttHovesMedium12]}
              />
            </View>
          )}
          {children}
        </Pressable>
        <ActionsTooltip
          showToolTip={showToolTip}
          onClose={onHideTooltip}
          tooltipPosition={tooltipPosition}
          msgActions={msgActions}
        />
      </>
    );
  }
);
