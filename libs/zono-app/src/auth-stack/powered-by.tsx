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

interface PoweredByProps {
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const PoweredBy: React.FC<PoweredByProps> = ({
  containerStyle = globalStyles.flexRowAlCenter,
  textStyle = [
    globalStyles.poppinRegular14,
    { color: colors['lightTheme'].textPrimary },
  ],
}) => {
  return (
    <View style={containerStyle}>
      <Text style={textStyle}>{Strings.POWERED_BY} </Text>
      <SVGS.PharmarackHorizontal height={120} width={120} />
      <Text
        style={[
          globalStyles.poppinRegular14,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {` (app-${Platform.OS}-1.0.1-uat)`}
      </Text>
    </View>
  );
};
