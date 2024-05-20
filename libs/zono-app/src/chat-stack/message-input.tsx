import React, { useMemo } from 'react';
import {
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../assets';
import { useMessageInputCore } from '@zonofi/pubnub-common';

interface MessageInputProps {
  hidden?: boolean;
  typingIndicator?: boolean;
}

export const MessageInput: React.FC<MessageInputProps> = ({
  hidden = false,
  typingIndicator = false,
}) => {
  const {
    file,
    setFile,
    isValidInputText,
    loader,
    sendMessage,
    setText,
    text,
    startTypingIndicator,
    stopTypingIndicator,
    messageType,
    setMessageType,
    disabled,
  } = useMessageInputCore();

  const inputDisabled = useMemo(
    () => loader || disabled || !isValidInputText(),
    [disabled, isValidInputText, loader]
  );

  const handleSendClick = () => {
    sendMessage();
  };

  const handleInputChange = (newText: string) => {
    if (typingIndicator) {
      newText.length ? startTypingIndicator() : stopTypingIndicator();
    }
    setText(newText);
  };

  return hidden ? (
    <View />
  ) : (
    <View
      style={[
        globalStyles.flexRowAlCenterJcFlexStart,
        globalStyles.pH16,
        globalStyles.pV16,
        globalStyles.borderRdTop16,
        globalStyles.shadowEffect,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <Icon
        type="antdesign"
        name="pluscircle"
        color={colors['lightTheme'].brandiesBlue}
        size={34}
      />

      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexRowAlCenterJcFlexStart,
          globalStyles.mH16,
          globalStyles.pH16,
          globalStyles.borderRd8,
          {
            backgroundColor: colors['lightTheme'].background,
          },
        ]}
      >
        <TextInput
          placeholder="Type your message..."
          style={[
            globalStyles.flex1,
            {
              backgroundColor: colors['lightTheme'].background,
            },
          ]}
          onChangeText={handleInputChange}
          value={text}
          onKeyPress={(e) => {
            if (e.nativeEvent.key === 'Enter') {
              sendMessage();
            }
          }}
          keyboardType="default"
          returnKeyType="done"
        />
        <TouchableOpacity
          disabled={loader || inputDisabled}
          onPress={handleSendClick}
        >
          {loader ? (
            <ActivityIndicator
              color={colors['lightTheme'].lynxBlue}
              size={'small'}
            />
          ) : (
            <SVGS.Airplane
              style={{
                color: inputDisabled
                  ? colors['lightTheme'].silverSand
                  : colors['lightTheme'].lynxBlue,
              }}
            />
          )}
        </TouchableOpacity>
        {/* <Icon
          type="font-awesome"
          name="microphone"
          color={colors['lightTheme'].textPrimaryGrey}
          size={24}
        /> */}
      </View>
    </View>
  );
};
