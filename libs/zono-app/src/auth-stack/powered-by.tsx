import React from 'react';
import {
  StyleProp,
  TextStyle,
  View,
  ViewStyle,
  Text,
  Platform,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import pkg from '../../../../apps/zono-mobile-app/package.json';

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
      <Text
        style={[
          globalStyles.poppinRegular8,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {` (app-${Platform.OS}-${pkg.version})`}
      </Text>
    </View>
  );
};
