import React from 'react';
import { MessageInputProps } from './message-input-common';
import { useMessageInputCore } from '../hooks';
import { View } from 'react-native';

export const MessageInput: React.FC<MessageInputProps> = ({ hidden }) => {
  const {} = useMessageInputCore();
  return hidden ? null : <View></View>;
};
