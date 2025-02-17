import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { messageInputStyles } from './styles';
import { conversationStyles } from '../styles';
import { theme } from '@zonofi/common';
import { chatStyles, ChatSVGS } from '@zonofi/chats-common';

interface InputBoxProps {
  disabled: boolean;
  inputDisabled: boolean;
  sendMessage: () => void;
  handleInputChange: (text: string) => void;
  text: string;
  loader: boolean;
}

export const InputBox: React.FC<InputBoxProps> = ({
  disabled,
  inputDisabled,
  sendMessage,
  handleInputChange,
  text,
  loader,
}) => {
  return (
    <View
      style={[
        conversationStyles.flexRowAlCenterJcFlexStart,
        // conversationStyles.flex1,
        messageInputStyles.inputBox,
      ]}
    >
      <TextInput
        allowFontScaling={false}
        placeholder={
          disabled ? 'You can send only template messages' : 'Type message...'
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
  );
};
