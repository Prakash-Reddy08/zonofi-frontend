import { Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import React from 'react';

interface AvatarProps {
  name: string;
  mobile: string;
  email: string;
}

export const AvatarView: React.FC<AvatarProps> = ({ name, mobile, email }) => {
  return (
    <View style={[globalStyles.alignItemsCenter, globalStyles.mT4]}>
      <SVGS.EmptyAvatar />
      <Text
        style={[
          globalStyles.poppinSemiBold20,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {name}
      </Text>
      <Text
        style={[
          globalStyles.poppinRegular14,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {mobile}
      </Text>
      <Text
        style={[
          globalStyles.poppinRegular14,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {email}
      </Text>
    </View>
  );
};
