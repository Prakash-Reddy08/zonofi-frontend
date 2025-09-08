import React, { useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { SVGS } from '../../../assets';
import { ACTUAL_WIDTH } from '../../../constants';
import { colors, globalStyles } from '../../../styles';

interface MessageInputBarProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onAttach?: () => void;
}

export const MessageInputBar: React.FC<MessageInputBarProps> = ({
  value,
  onChangeText,
  onSend,
  onAttach,
  ...rest
}) => {
  const textInputRef = useRef<TextInput>(null);

  return (
    <View
      style={[
        globalStyles.pH12,
        globalStyles.pV8,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.gap8,
        { backgroundColor: colors['lightTheme'].white, elevation: 20 },
      ]}
    >
      <View>
        <TextInput
          ref={textInputRef}
          style={[
            globalStyles.borderWidth1,
            globalStyles.borderRd8,
            globalStyles.pV0,
            globalStyles.pL10,
            globalStyles.ttHovesRegular16,
            {
              height: 46,
              width: ACTUAL_WIDTH * 0.86,
              borderColor: colors['lightTheme'].dimGray,
              color: colors['lightTheme'].black,
              paddingRight: 35,
            },
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={'Add a comment'}
          placeholderTextColor={colors['lightTheme'].ashGray}
          multiline
          numberOfLines={3}
          {...rest}
        />

        {/* Attachment Button */}
        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={globalStyles.hitSlopStyle}
          style={[
            globalStyles.posAbsolute,
            globalStyles.posRight0,
            { top: 14, right: 10 },
          ]}
          onPress={onAttach}
          disabled
        >
          <SVGS.DocBlueIcon />
        </TouchableOpacity>
      </View>

      {/* Send Button */}
      <TouchableOpacity
        activeOpacity={0.7}
        hitSlop={globalStyles.hitSlopStyle}
        onPress={onSend}
      >
        <SVGS.SentMessage />
      </TouchableOpacity>
    </View>
  );
};
