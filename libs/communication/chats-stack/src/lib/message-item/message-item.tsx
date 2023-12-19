import {
  MessagePayload,
  MessageRendererProps,
} from '@pubnub/react-chat-components';
import { Avatar, colors, fontConfig, globalStyles } from '@zonofi/shared';
import moment from 'moment';
import React from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import WelcomeMessage from '../welcome-message/welcome-message';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import UserSignature from '../user-signature/user-signature';

/* eslint-disable-next-line */
export interface MessageItemProps extends MessageRendererProps {
  channelName: string;
}

export const MessageItem: React.FC<MessageItemProps> = ({
  channelName,
  message,
  ...msgProps
}) => {
  console.log(message, msgProps, 'MESSAGES');
  const { meta, timetoken } = message;
  const msg = message.message as MessagePayload;

  return meta?.['welcome'] ? (
    <WelcomeMessage channelName={channelName} />
  ) : (
    <View style={[globalStyles.flexRowAlFlexStart]}>
      <View style={[globalStyles.mR12]}>
        <Avatar title={'User Name'} size={40} />
      </View>
      <View>
        <UserSignature msgTime={timetoken as string} />
        <Text style={[globalStyles.segoeRegular14, { color: '#1D1D22' }]}>
          {msg?.text}
        </Text>
      </View>
    </View>
  );
};

export default MessageItem;
