import Clipboard from '@react-native-clipboard/clipboard';
import {
  dispatch,
  updateDeleteMessage,
  updateForwardMessage,
  updateReplyingToMessage,
} from '@zonofi/seller-rtk-store';
import { MessageActionKeys } from '@zonofi/pubnub-common';
import { SVGS } from '../assets';
import { View } from 'react-native';
import { colors } from '../styles';

interface MessageActionIconProps {
  messageEnvelope: any;
  onHideTooltip: () => void;
  onMessageActionPress: Partial<
    Record<MessageActionKeys, (val?: string) => void>
  >;
  msgText: string;
  fileSource: string;
}

export const getMessageActionIcons = ({
  messageEnvelope,
  onHideTooltip,
  onMessageActionPress,
  msgText,
  fileSource,
}: MessageActionIconProps): Record<
  MessageActionKeys,
  { icon: JSX.Element; onPress: () => void; color?: string }
> => ({
  copy: {
    icon: <SVGS.Copy />,
    onPress: () => {
      Clipboard.setString(msgText);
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
      dispatch(updateReplyingToMessage(messageEnvelope.message));
      onHideTooltip();
    },
  },
  forward: {
    icon: <SVGS.Forward />,
    onPress: () => {
      dispatch(updateForwardMessage(messageEnvelope));
      onMessageActionPress?.['forward'] && onMessageActionPress?.['forward']();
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
        onMessageActionPress?.['parse'](fileSource);
      onHideTooltip();
    },
  },
});

export type MessageActionIcons = ReturnType<typeof getMessageActionIcons>;
