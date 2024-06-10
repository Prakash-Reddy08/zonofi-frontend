import Clipboard from '@react-native-clipboard/clipboard';
import {
  MessageEnvelope,
  dispatch,
  getAllChannelsAndThreads,
  store,
  updateDeleteMessage,
  updateForwardMessage,
  updateReplyingToMessage,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { LayoutChangeEvent, Pressable, Vibration, View } from 'react-native';
import { SVGS } from '../../assets';
import { Avatar } from '../../common';
import { colors, globalStyles } from '../../styles';
import {
  MessageActionKeys,
  isOwnMessage,
  useGetMessageActionsMap,
} from '@zonofi/pubnub-common';
import { ActionsTooltip, TooltipItem } from '../actions-tooltip';

interface MessageItemProps {
  children: JSX.Element;
  envelope: MessageEnvelope;
  replyMessageEnvelope: MessageEnvelope | undefined;
  onPressReplyMessage: () => void;
  onMessageActionPress: Partial<Record<MessageActionKeys, () => void>>;
}

const YOffSet = 100;
const XOffSet = 16;

export const MessageItem: React.FC<MessageItemProps> = ({
  children,
  envelope,
  replyMessageEnvelope,
  onPressReplyMessage,
  onMessageActionPress,
}) => {
  const itemRef = React.useRef(null);

  const { message, channel, actions } = envelope;
  const currentChannel = getAllChannelsAndThreads(store.getState())?.[channel];
  const { sId, user, text } = message;
  const { fName = '-' } = user || {};
  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;

  const isOwn = isOwnMessage(sId, currentChannel);
  const [showToolTip, setShowToolTip] = React.useState(false);
  const [tooltipPosition, setTooltipPosition] = React.useState({
    y: YOffSet,
    x: XOffSet,
  });

  const onShowToolTip = () => setShowToolTip(true);
  const onHideTooltip = () => setShowToolTip(false);

  const onLayoutChange = (e: LayoutChangeEvent) => {
    setTooltipPosition({
      y: e.nativeEvent.layout.y,
      x: e.nativeEvent.layout.x,
    });
  };

  const messageActionIcons: Record<
    MessageActionKeys,
    { icon: JSX.Element; onPress: () => void; color?: string }
  > = {
    copy: {
      icon: <SVGS.Copy />,
      onPress: () => {
        Clipboard.setString(editedText || text || '');
        onHideTooltip();
      },
    },
    edit: {
      icon: <SVGS.EditGrey />,
      onPress: () => {
        onHideTooltip();
      },
    },
    reply: {
      icon: <SVGS.Reply />,
      onPress: () => {
        dispatch(updateReplyingToMessage(message));
        onHideTooltip();
      },
    },
    forward: {
      icon: <SVGS.Forward />,
      onPress: () => {
        dispatch(updateForwardMessage(envelope));
        onMessageActionPress?.['forward'] &&
          onMessageActionPress?.['forward']();
        onHideTooltip();
      },
    },
    thread: {
      icon: <View />,
      onPress: () => {
        onHideTooltip();
      },
    },
    delete: {
      icon: <SVGS.Delete />,
      onPress: () => {
        dispatch(updateDeleteMessage(envelope));
        onMessageActionPress?.['delete'] && onMessageActionPress?.['delete']();
        onHideTooltip();
      },
      color: colors['lightTheme'].red70Opacity,
    },
    star: {
      icon: <SVGS.Star />,
      onPress: () => {
        onHideTooltip();
      },
    },
    pin: {
      icon: <SVGS.Pin />,
      onPress: () => {
        onHideTooltip();
      },
    },
  };

  const actionItems = Object.fromEntries(
    Object.entries(messageActionIcons).map(([key, { icon, onPress }]) => [
      key,
      <TooltipItem onPress={onPress} icon={icon} name={key} />,
    ])
  ) as Record<MessageActionKeys, JSX.Element>;

  const msgActions = Object.values(
    useGetMessageActionsMap(actionItems, envelope)
  );

  const updateToolTipPosition = () => {
    if (itemRef.current) {
      itemRef.current.measure((fx, fy, width, height, pageX, pageY) => {
        setTooltipPosition({
          x: pageX,
          y: pageY,
        });
      });
    }
  };

  const onLongPress = () => {
    updateToolTipPosition();
    if (msgActions.length) {
      Vibration.vibrate(200);
      onShowToolTip();
    }
  };

  return (
    <>
      <Pressable
        ref={itemRef}
        onLayout={onLayoutChange}
        // onLongPress={onLongPress}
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
            ? {
                justifyContent: 'flex-end',
              }
            : {
                justifyContent: 'flex-start',
              },
        ]}
      >
        {!isOwn && fName && (
          <View
            style={[
              {
                justifyContent: 'flex-end',
              },
            ]}
          >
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
};
