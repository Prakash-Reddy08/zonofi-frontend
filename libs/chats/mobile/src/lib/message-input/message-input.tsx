import { MessageInputProps, useMessageInputCore } from '@zonofi/chats-common';
import { theme } from '@zonofi/common';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import React, { useState } from 'react';
import { View } from 'react-native';
import Animated, { Layout } from 'react-native-reanimated';
import { ChatActionsButton, ChatActionsMenu } from '../chat-actions-menu';
import { conversationStyles } from '../styles';
import { FilePreview } from './file-preview';
import { ReplyTo } from './reply-to';
import { messageInputStyles } from './styles';
import { InputBox } from './input-box';

interface MessageInputNativeProps extends MessageInputProps {
  onCheckInOrOut?: (() => void) | false;
}

export const MessageInput: React.FC<MessageInputNativeProps> = ({
  hidden,
  channelId: subChannelId,
  onCheckInOrOut = false,
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const channelId = subChannelId || channel?.id || '';

  const {
    disabled,
    handleInputChange,
    text,
    sendMessage,
    inputDisabled,
    loader,
    handleFileChange,
    file,
  } = useMessageInputCore({ channelId });

  const [showActionsMenu, setShowActionsMenu] = useState(false);

  return hidden ? null : (
    <Animated.View
      layout={Layout}
      style={[
        messageInputStyles.container,
        { backgroundColor: theme.chat.input.container },
      ]}
    >
      {Boolean(file?.length) && (
        <FilePreview
          file={file?.[0]}
          onCrossPress={() => handleFileChange([])}
        />
      )}
      <ReplyTo />
      <View
        style={[conversationStyles.flexRowAlCenter, conversationStyles.gap8]}
      >
        <ChatActionsButton
          isRotated={showActionsMenu}
          setIsRotated={setShowActionsMenu}
        />
        <InputBox
          disabled={disabled}
          inputDisabled={inputDisabled}
          sendMessage={sendMessage}
          handleInputChange={handleInputChange}
          text={text}
          loader={loader}
          style={conversationStyles.flex1}
        />
      </View>
      {showActionsMenu && (
        <ChatActionsMenu
          onClose={() => setShowActionsMenu(false)}
          handleFileChange={handleFileChange}
          onCheckInOrOut={onCheckInOrOut}
        />
      )}
    </Animated.View>
  );
};
