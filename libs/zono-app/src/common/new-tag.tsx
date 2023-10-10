import React from 'react';
import { View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { SVGS } from '../assets';

export const NewTag: React.FC = () => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.pH4,
        globalStyles.borderRd4,
        globalStyles.mL10,
        {
          backgroundColor: colors['lightTheme'].magentaViolet10Opacity,
        },
      ]}
    >
      <SVGS.New />
      <Text
        style={[
          globalStyles.segoeUIBold10,
          globalStyles.mL4,
          { color: colors['lightTheme'].magentaViolet },
        ]}
      >
        {Strings.NEW}
      </Text>
    </View>
  );
};
