import React from 'react';
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';
import { Text } from '../common';

interface PoweredByProps {
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const PoweredBy: React.FC<PoweredByProps> = ({
  containerStyle = globalStyles.flexColumnAlCenter,
  textStyle = [
    globalStyles.ttHovesRegular12,
    globalStyles.mB3,
    globalStyles.mR4,
    {
      color: colors['lightTheme'].primaryTextBlack,
    },
  ],
}) => {
  return (
    <View style={[containerStyle]}>
      <View style={[globalStyles.flexRowAlCenter]}>
        <Text style={textStyle}>{Strings.POWERED_BY} </Text>
        <SVGS.HorizontalLogo height={60} width={60} />
      </View>
    </View>
  );
};
