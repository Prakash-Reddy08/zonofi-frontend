import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import { Text } from './text';

interface ComingSoonPlaceholderProps {
  featureName: string;
}

export const ComingSoonPlaceholder: React.FC<ComingSoonPlaceholderProps> = ({
  featureName,
}) => {
  return (
    <View
      style={[
        globalStyles.flexColAlCenterJcCenter,
        globalStyles.flex1,
        globalStyles.pH16,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <SVGS.Rocket />
      <Text
        style={[
          globalStyles.ttHovesDemiBold14,
          globalStyles.mT6,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {Strings.X_FEATURE_COMING_SOON.replace('X', featureName)}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {Strings.NOTIFY_YOU}
      </Text>
    </View>
  );
};
