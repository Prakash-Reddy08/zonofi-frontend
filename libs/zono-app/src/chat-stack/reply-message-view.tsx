import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';
import {
  dispatch,
  getCurrentChannel,
  updateReplyingToMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { isOwnMessage } from '@zonofi/pubnub-common';
import { startCase } from 'lodash';
import { MessagePayload } from '@zonofi/common';

interface ReplyMessageViewProps {
  message: MessagePayload;
}

export const ReplyMessageView: React.FC<ReplyMessageViewProps> = ({
  message,
}) => {
  const textMessage = message?.text;
  const fName = message?.user?.fName;
  const currentChannel = useAppSelector(getCurrentChannel);

  const onCancelReplyMessage = () => {
    dispatch(updateReplyingToMessage());
  };

  const isOwn = isOwnMessage(message.sId, currentChannel);
  const title = isOwn ? Strings.YOU : fName || '-';
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcFlexStart,
        globalStyles.pL16,
        globalStyles.pV8,
        {
          borderLeftWidth: 2,
          borderLeftColor: colors['lightTheme'].verdelite,
        },
      ]}
    >
      <View
        style={{
          width: ACTUAL_WIDTH * 0.84,
        }}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].verdelite },
          ]}
        >
          {title}
        </Text>
        <Text
          numberOfLines={1}
          style={[
            globalStyles.ttHovesRegular14,
            { color: colors['lightTheme'].darkGrey },
          ]}
        >
          {textMessage || startCase(message?.type) || ''}
        </Text>
      </View>
      <TouchableOpacity onPress={onCancelReplyMessage}>
        <Icon
          name={'close'}
          type={'material-community'}
          size={22}
          color={colors['lightTheme'].darkGrey}
        />
      </TouchableOpacity>
    </View>
  );
};
