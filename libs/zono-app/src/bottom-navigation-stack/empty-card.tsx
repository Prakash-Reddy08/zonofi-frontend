import React from 'react';
import { View, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import { Strings } from '../constants';

interface Props {
  containerStyles?: StyleProp<ViewStyle>;
  textStyles?: StyleProp<TextStyle>;
}

export const EmptyCard: React.FC<Props> = (props) => {
  return (
    <View
      style={[
        { backgroundColor: colors.lightTheme.white },
        globalStyles.borderRd10,
        globalStyles.p20,
        globalStyles.flexColAlCenterJcCenter,
        props?.containerStyles,
      ]}
    >
      <SVGS.Rocket />
      <Text
        style={[
          globalStyles.pT14,
          { fontSize: 18, color: colors.lightTheme.black },
          props?.textStyles,
        ]}
      >
        {Strings.FEATURE_COMING_SOON}
      </Text>
    </View>
  );
};
