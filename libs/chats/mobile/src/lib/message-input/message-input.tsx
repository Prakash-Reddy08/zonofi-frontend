import React, { useRef, useState } from 'react';
import { View } from 'react-native';
import {
  ChatSVGS,
  MessageInputModes,
  MessageInputProps,
  MessageModeIterface,
  useMessageInputCore,
} from '@zonofi/chats-common';
import { theme } from '@zonofi/common';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import Animated, { Layout } from 'react-native-reanimated';
import { ChatActionsButton, ChatActionsMenu } from '../chat-actions-menu';
import { conversationStyles } from '../styles';
import { FilePreview } from './file-preview';
import { ReplyTo } from './reply-to';
import { messageInputStyles } from './styles';
import { InputBox } from './input-box';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { MessageModeModal } from './message-mode-modal';

interface MessageInputNativeProps extends MessageInputProps {
  onCheckInOrOut?: (() => void) | false;
}

const messageModesData: MessageModeIterface[] = [
  {
    key: 'customer' as MessageInputModes,
    icon: <ChatSVGS.UserSmall />,
    title: 'Send to Customer',
  },
  {
    key: 'internal' as MessageInputModes,
    icon: <ChatSVGS.NotePad />,
    title: 'Internal Notes',
  },
];

export const MessageInput: React.FC<MessageInputNativeProps> = ({
  hidden,
  channelId: subChannelId,
  onCheckInOrOut = false,
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const channelId = subChannelId || channel?.id || '';
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const {
    disabled,
    handleInputChange,
    text,
    sendMessage,
    inputDisabled,
    loader,
    handleFileChange,
    file,
    messageMode,
    handleModeSelector,
  } = useMessageInputCore({ channelId });

  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [showMessageModeModal, setShowMessageModeModal] = useState(false);

  return (
    <>
      {hidden ? null : (
        <Animated.View
          layout={Layout}
          style={[
            messageInputStyles.container,
            { backgroundColor: theme.chat.input.container },
          ]}
        >
          <KeyboardAwareScrollView
            ref={scrollViewRef}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid
            showsVerticalScrollIndicator={false}
            extraScrollHeight={270}
            enableAutomaticScroll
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
              <InputBox
                disabled={disabled}
                inputDisabled={inputDisabled}
                sendMessage={sendMessage}
                handleInputChange={handleInputChange}
                text={text}
                loader={loader}
                style={conversationStyles.flex1}
                onModePress={() => setShowMessageModeModal((prev) => !prev)}
                isMessageModeShown={showMessageModeModal}
                messageMode={messageMode}
              />
            </View>
            {showActionsMenu && (
              <ChatActionsMenu
                onClose={() => setShowActionsMenu(false)}
                handleFileChange={handleFileChange}
                onCheckInOrOut={onCheckInOrOut}
              />
            )}
          </KeyboardAwareScrollView>
        </Animated.View>
      )}

      <MessageModeModal
        visible={showMessageModeModal}
        messageModes={messageModesData}
        selectedModes={messageMode}
        onSelectModePress={(item) => {
          setShowMessageModeModal(false);
          handleModeSelector(item?.key);
        }}
        onClosePress={() => setShowMessageModeModal(false)}
      />
    </>
  );
};
