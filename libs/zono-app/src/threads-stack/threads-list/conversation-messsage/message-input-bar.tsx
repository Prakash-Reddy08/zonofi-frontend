import React, { useRef, useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  TextInputProps,
  NativeSyntheticEvent,
  TextInputContentSizeChangeEventData,
} from 'react-native';
import { SVGS } from '../../../assets';
import { ACTUAL_WIDTH } from '../../../constants';
import { colors, globalStyles } from '../../../styles';
import { ActivityIndicator } from 'react-native-paper';
import { Strings } from '../../../locales';

interface MessageInputBarProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onAttach?: () => void;
  sendLoader?: boolean;
  sendDisable?: boolean;
}

const DEFAULT_HEIGHT = 46;
const MAX_LINES = 3;
const MAX_HEIGHT = DEFAULT_HEIGHT * MAX_LINES;

export const MessageInputBar: React.FC<MessageInputBarProps> = ({
  value,
  onChangeText,
  onSend,
  onAttach,
  sendLoader = false,
  sendDisable = false,
  ...rest
}) => {
  const textInputRef = useRef<TextInput | null>(null);

  const [inputHeight, setInputHeight] = useState<number>(DEFAULT_HEIGHT);

  const handleContentSizeChange = (
    e: NativeSyntheticEvent<TextInputContentSizeChangeEventData>,
  ) => {
    const contentHeight = e.nativeEvent.contentSize.height || DEFAULT_HEIGHT;
    const newHeight = Math.min(
      Math.max(DEFAULT_HEIGHT, contentHeight),
      MAX_HEIGHT,
    );
    if (Math.abs(newHeight - inputHeight) > 0.5) {
      setInputHeight(newHeight);
    }
  };

  return (
    <View
      style={[
        globalStyles.pH12,
        globalStyles.pV8,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        { backgroundColor: colors['lightTheme'].white, elevation: 20 },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter, globalStyles.flex1]}>
        <TextInput
          ref={textInputRef}
          value={value}
          onChangeText={onChangeText}
          onContentSizeChange={handleContentSizeChange}
          multiline
          placeholder={Strings.ADD_COMMENT}
          placeholderTextColor={colors['lightTheme'].ashGray}
          scrollEnabled={inputHeight >= MAX_HEIGHT}
          style={[
            globalStyles.borderWidth1,
            globalStyles.borderRd8,
            globalStyles.pV0,
            globalStyles.pL10,
            globalStyles.ttHovesRegular16,
            {
              height: inputHeight,
              minHeight: DEFAULT_HEIGHT,
              maxHeight: MAX_HEIGHT,
              width: ACTUAL_WIDTH * 0.86,
              borderColor: colors['lightTheme'].dimGray,
              color: colors['lightTheme'].black,
              paddingRight: 35,
            },
          ]}
          maxLength={200}
          {...rest}
        />

        {/* Attachment Button */}
        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={globalStyles.hitSlopStyle}
          style={{ right: 28, opacity: 0.6 }}
          onPress={onAttach}
          disabled
        >
          <SVGS.DocBlueIcon />
        </TouchableOpacity>
      </View>

      {/* Send Button */}
      {sendLoader ? (
        <ActivityIndicator
          size={20}
          color={colors['lightTheme'].brandiesBlue}
        />
      ) : (
        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={globalStyles.hitSlopStyle}
          onPress={onSend}
          disabled={sendDisable}
          style={{ opacity: sendDisable && !sendLoader ? 0.6 : 1 }}
        >
          <SVGS.SentMessage />
        </TouchableOpacity>
      )}
    </View>
  );
};
