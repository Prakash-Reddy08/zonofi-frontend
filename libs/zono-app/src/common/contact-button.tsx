import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import { Text } from './text';

interface ContactButtonProps {
  options: ('call' | 'message')[];
  onPressCall?: () => void;
  onPressMessage?: () => void;
  phone?: boolean;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  options,
  onPressCall,
  onPressMessage,
  phone = false,
}) => {
  const renderButton = (option: 'call' | 'message') => {
    const isCall = option === 'call';

    return (
      <TouchableOpacity
        key={option}
        activeOpacity={0.7}
        style={[
          globalStyles.width49,

          globalStyles.pV16,
          globalStyles.borderRd16,
          globalStyles.alignItemsCenter,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
        onPress={isCall ? onPressCall : onPressMessage}
      >
        {isCall ? <SVGS.PhoneBlue /> : <SVGS.ThreadBlue />}
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].black },
          ]}
        >
          {isCall ? Strings.CALL : Strings.SEND_MESSAGE}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[
        !phone
          ? globalStyles.flexRowAlCenterJcSpaceBetn
          : globalStyles.flexRowAlCenterJcCenter,
      ]}
    >
      {options?.map((option) => renderButton(option))}
    </View>
  );
};

export default ContactButton;
