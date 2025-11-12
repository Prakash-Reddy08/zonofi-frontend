import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { messageInputStyles } from './styles';
import { ACTUAL_HEIGHT, conversationStyles } from '../styles';
import { colors, theme } from '@zonofi/common';
import { chatStyles, ChatSVGS, MessageInputModes } from '@zonofi/chats-common';
import { ActivityIndicator } from 'react-native-paper';
import { TouchableEvent } from '../touchable-event';
import Icon from 'react-native-easy-icon';
import { i18nService } from '@zonofi/i18n';

interface InputBoxProps {
  disabled: boolean;
  inputDisabled: boolean;
  sendMessage: () => void;
  handleInputChange: (text: string) => void;
  text: string;
  loader: boolean;
  style?: StyleProp<ViewStyle>;
  onModePress?: () => void;
  isMessageModeShown?: boolean;
  messageMode?: MessageInputModes;
}

export const InputBox: React.FC<InputBoxProps> = ({
  disabled,
  inputDisabled,
  sendMessage,
  handleInputChange,
  text,
  loader,
  style,
  onModePress,
  isMessageModeShown,
  messageMode,
}) => {
  return (
    <View
      style={[
        conversationStyles.flexRowAlCenterJcFlexStart,
        messageInputStyles.inputBox,
        {
          backgroundColor:
            messageMode === 'internal'
              ? colors.cosmicLatte
              : theme.chat.input.background,
        },
        style,
      ]}
    >
      <TouchableEvent
        style={conversationStyles.flexRowAlCenter}
        onPress={onModePress}
      >
        {messageMode === 'internal' ? (
          <ChatSVGS.NotePad />
        ) : (
          <ChatSVGS.UserSmall />
        )}
        <Icon
          type={'feather'}
          name={isMessageModeShown ? 'chevron-up' : 'chevron-down'}
          size={24}
        />
      </TouchableEvent>
      <View
        style={{
          width: 1.5,
          backgroundColor: colors.mistGray,
          minHeight: 50,
          maxHeight: ACTUAL_HEIGHT * 0.2,
        }}
      />
      <TextInput
        allowFontScaling={false}
        placeholder={i18nService.t(
          `chats:${
            disabled
              ? 'CHAT_INPUT_PLACEHOLDER_TEMPLATE_ONLY'
              : messageMode === 'internal'
                ? 'CHAT_INPUT_PLACEHOLDER_INTERNAL'
                : 'CHAT_INPUT_PLACEHOLDER_DEFAULT'
          }`
        )}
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
  );
};
