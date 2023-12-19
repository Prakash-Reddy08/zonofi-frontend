import { Avatar, colors, globalStyles } from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface WelcomeMessageProps {
  channelName: string;
}

export const WelcomeMessage: React.FC<WelcomeMessageProps> = ({
  channelName,
}) => {
  return (
    <View>
      <Avatar title={channelName} size={80} />
      <Text style={[globalStyles.segoeRegular24, { color: '#1D1D22' }]}>
        Welcome to <Text style={[globalStyles.segoeBold24]}>{channelName}</Text>{' '}
        channel!
      </Text>
      <Text style={[globalStyles.segoeRegular16, { color: '#808285' }]}>
        This is the very beginning of the {channelName} channel. You can use{' '}
        <Text style={{ color: '#1D1D22' }}>@custmername</Text> to address them.
      </Text>
    </View>
  );
};

export default WelcomeMessage;
