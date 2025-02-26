import {
  MessageInputProps,
  chatStyles,
  useMessageInputCore,
} from '@zonofi/chats-common';
import { ChatActionType, theme } from '@zonofi/common';
import {
  ChannelTypeEnum,
  dispatch,
  getCurrentChannel,
  getFieldAutomationConfig,
  updateChatActionDrawer,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Animated, { Layout } from 'react-native-reanimated';
import { ChatActionsButton, ChatActionsMenu } from '../chat-actions-menu';
import { conversationStyles } from '../styles';
import { FilePreview } from './file-preview';
import { ReplyTo } from './reply-to';
import { messageInputStyles } from './styles';
import { InputBox } from './input-box';
import { Text } from '../text';

type InputVariant = 'default' | 'quick-action';

export const MessageInput: React.FC<MessageInputProps> = ({
  hidden,
  channelId: subChannelId,
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const channelId = subChannelId || channel?.id || '';
  const isCustomerThread = channel?.type === ChannelTypeEnum.CUSTOMERTHREAD;
  const loggedInUser = useGetLoggedInUserType();
  const { disableRetailingWithoutCheckIn } =
    useAppSelector(getFieldAutomationConfig) || {};

  const variant: InputVariant = React.useMemo(
    () =>
      loggedInUser === 'sales' &&
      disableRetailingWithoutCheckIn &&
      isCustomerThread
        ? 'quick-action'
        : 'default',
    [loggedInUser, disableRetailingWithoutCheckIn, isCustomerThread]
  );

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
      <InputContent
        variant={variant}
        disabled={disabled}
        inputDisabled={inputDisabled}
        sendMessage={sendMessage}
        handleInputChange={handleInputChange}
        text={text}
        loader={loader}
        showActionsMenu={showActionsMenu}
        setShowActionsMenu={setShowActionsMenu}
        customerId={channel?.customerId}
      />
      {showActionsMenu && (
        <ChatActionsMenu
          onClose={() => setShowActionsMenu(false)}
          handleFileChange={handleFileChange}
        />
      )}
    </Animated.View>
  );
};

interface InputContentProps {
  variant: InputVariant;
  disabled: boolean;
  inputDisabled: boolean;
  sendMessage: () => void;
  handleInputChange: (text: string) => void;
  text: string;
  loader: boolean;
  showActionsMenu: boolean;
  setShowActionsMenu: (show: boolean) => void;
  customerId?: string;
}

const InputContent: React.FC<InputContentProps> = ({
  variant,
  disabled,
  inputDisabled,
  sendMessage,
  handleInputChange,
  text,
  loader,
  showActionsMenu,
  setShowActionsMenu,
  customerId = '',
}) => {
  const onActionPress = (type: ChatActionType) => {
    dispatch(
      updateChatActionDrawer({
        open: true,
        type,
        customerId,
      })
    );
  };

  if (variant === 'quick-action') {
    return (
      <View style={[conversationStyles.gap8]}>
        <InputBox
          disabled={disabled}
          inputDisabled={inputDisabled}
          sendMessage={sendMessage}
          handleInputChange={handleInputChange}
          text={text}
          loader={loader}
        />
        <View
          style={[
            conversationStyles.flexRowAlCenterJcSpaceBetn,
            messageInputStyles.optionsContainer,
            conversationStyles.gap8,
          ]}
        >
          <ChatActionsButton
            isRotated={showActionsMenu}
            setIsRotated={setShowActionsMenu}
          />
          <QuickActionButton
            text="Create Order"
            onPress={() => onActionPress(ChatActionType.SEND_ORDERS)}
          />
          <QuickActionButton
            text="Collect Payment"
            onPress={() => onActionPress(ChatActionType.COLLECT_PAYMENT)}
          />
        </View>
      </View>
    );
  }
  return (
    <View style={[conversationStyles.flexRowAlCenter, conversationStyles.gap8]}>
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
  );
};

const QuickActionButton: React.FC<{ text: string; onPress: () => void }> = ({
  text,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[messageInputStyles.quickActionButton]}
    >
      <Text style={[chatStyles.fontSemiBold16White]}>{text}</Text>
    </TouchableOpacity>
  );
};
