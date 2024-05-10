import React from 'react';
import { TextInput, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';

export const MessageInput: React.FC = () => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcFlexStart,
        globalStyles.pH16,
        globalStyles.pV16,
        globalStyles.borderRdTop16,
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
        />
        <Icon
          type="font-awesome"
          name="microphone"
          color={colors['lightTheme'].textPrimaryGrey}
          size={24}
        />
      </View>
    </View>
  );
};
