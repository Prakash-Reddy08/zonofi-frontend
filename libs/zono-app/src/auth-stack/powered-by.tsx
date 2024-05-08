import React from 'react';
import { StyleProp, TextStyle, View, ViewStyle, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

interface PoweredByProps {
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const PoweredBy: React.FC<PoweredByProps> = ({
  containerStyle = globalStyles.flexColumnAlCenter,
  textStyle = [
    UltimateConfig.APP === AppName.PHARMCONNECT
      ? globalStyles.poppinRegular14
      : globalStyles.poppinRegular10,
    { color: colors['lightTheme'].textPrimary },
  ],
}) => {
  return (
    <View style={[containerStyle, globalStyles.mV4]}>
      <View style={[globalStyles.flexRowAlCenter]}>
        <Text style={textStyle}>{Strings.POWERED_BY} </Text>
        <SVGS.HorizontalLogo />
      </View>
    </View>
  );
};
