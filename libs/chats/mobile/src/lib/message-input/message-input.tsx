import {
  ChatSVGS,
  MessageInputProps,
  chatStyles,
  useMessageInputCore,
} from '@zonofi/chats-common';
import { theme } from '@zonofi/common';
import { getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { Layout } from 'react-native-reanimated';
import { ChatActionsButton, ChatActionsMenu } from '../chat-actions-menu';
import { conversationStyles } from '../styles';
import { FilePreview } from './file-preview';
import { ReplyTo } from './reply-to';
import { messageInputStyles } from './styles';

export const MessageInput: React.FC<MessageInputProps> = ({
  hidden,
  channelId: subChannelId,
}) => {
  const channel = useAppSelector(getCurrentChannelId);
  const channelId = subChannelId || channel;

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
      <View style={[conversationStyles.flexRowAlCenter]}>
        <ChatActionsButton
          isRotated={showActionsMenu}
          setIsRotated={setShowActionsMenu}
        />
        <View
          style={[
            conversationStyles.flexRowAlCenterJcFlexStart,
            conversationStyles.flex1,
            messageInputStyles.inputBox,
          ]}
        >
          <TextInput
            placeholder={
              disabled
                ? 'You can send only template messages'
                : 'Type message...'
            }
            placeholderTextColor={theme.text.secondary}
            style={[
              conversationStyles.flex1,
              chatStyles.fontRegular16Primary,
              messageInputStyles.input,
            ]}
            onChangeText={handleInputChange}
            value={text}
            keyboardType="default"
            returnKeyType="done"
            multiline={true}
            scrollEnabled={true}
            editable={!disabled}
          />
          <TouchableOpacity disabled={inputDisabled} onPress={sendMessage}>
            {loader ? (
              <ActivityIndicator color={theme.text.highlight} size={'small'} />
            ) : (
              <ChatSVGS.Airplane
                style={{
                  color: inputDisabled
                    ? theme.text.secondary
                    : theme.text.highlight,
                }}
              />
            )}
          </TouchableOpacity>
        </View>
      </View>
      {showActionsMenu && (
        <ChatActionsMenu
          onClose={() => setShowActionsMenu(false)}
          handleFileChange={handleFileChange}
        />
      )}
    </Animated.View>
  );
};
