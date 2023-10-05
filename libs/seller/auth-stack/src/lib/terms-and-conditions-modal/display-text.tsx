import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';

interface DisplayTextProps {
  text: string;
  heading?: boolean;
  bulleted?: boolean;
}

export const DisplayText: React.FC<DisplayTextProps> = ({
  text,
  heading = false,
  bulleted = false,
}) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
      {bulleted ? (
        <Icon
          type="octicon"
          name="dot"
          size={16}
          color={colors.gray.primary}
          style={{ marginRight: 16, marginVertical: 6 }}
        />
      ) : null}
      <Text
        style={{
          color: colors.gray.primary,
          fontSize: 16,
          lineHeight: 22,
          ...(heading
            ? fontConfig.default.segoeBold
            : fontConfig.default.segoeRegular),
          marginBottom: heading ? 2 : 16,
        }}
      >
        {text}
      </Text>
    </View>
  );
};
