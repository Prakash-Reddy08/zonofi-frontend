import React from 'react';
import { StyleProp, TextStyle, View, ViewStyle, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { SVGS } from '../assets';

interface PoweredByProps {
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const PoweredBy: React.FC<PoweredByProps> = ({
  containerStyle = globalStyles.flexRowAlCenter,
  textStyle = [
    globalStyles.poppinRegular12,
    { color: colors['lightTheme'].textPrimary },
  ],
}) => {
  return (
    <View style={containerStyle}>
      <Text style={textStyle}>{Strings.POWERED_BY} </Text>
      <SVGS.PharmarackHorizontal height={100} width={100} />
    </View>
  );
};
