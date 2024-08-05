import Clipboard from '@react-native-clipboard/clipboard';
import {
  dispatch,
  MessageEnvelope,
  updateDeleteMessage,
  updateForwardMessage,
  updateReplyingToMessage,
} from '@zonofi/seller-rtk-store';
import { MessageActionKeys } from '@zonofi/pubnub-common';
import { SVGS } from '../assets';
import { View } from 'react-native';
import { colors } from '../styles';

interface MessageActionIconProps {
  messageEnvelope: MessageEnvelope;
  onHideTooltip: () => void;
  onMessageActionPress: Partial<Record<MessageActionKeys, (val?: any) => void>>;
}

export const getMessageActionIcons = ({
  messageEnvelope,
  onHideTooltip,
  onMessageActionPress,
}: MessageActionIconProps): Record<
  MessageActionKeys,
  { icon: JSX.Element; onPress: () => void; color?: string }
> => {
  const { actions, message } = messageEnvelope;

  const messageUpdated = actions?.['updated'] || {};
  const editedText = (
    Object.entries(messageUpdated).pop() || []
  ).shift() as string;

  const { text, fileUrl, media = [] } = message;

  const fileSource = fileUrl || media[0]?.path || media[0]?.cUrl || '';
  const contentType = media[0]?.cntType
    ? media[0]?.cntType.includes('/')
      ? media[0]?.cntType
      : media[0]?.cntType === 'pdf'
      ? 'application/pdf'
      : `image/${media[0]?.cntType}`
    : '';

  return {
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
        dispatch(updateForwardMessage(messageEnvelope));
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
        dispatch(updateDeleteMessage(messageEnvelope));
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
    parse: {
      icon: <SVGS.Copy />,
      onPress: () => {
        onMessageActionPress?.['parse'] &&
          onMessageActionPress?.['parse']({ fileSource, contentType });
        onHideTooltip();
      },
    },
  };
};

export type MessageActionIcons = ReturnType<typeof getMessageActionIcons>;
