import React from 'react';
import { Text, StyleSheet, StyleProp, TextStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import _ from 'lodash';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface GradientTextProps {
  text: string | undefined;
  textStyle?: StyleProp<TextStyle>;
  size?: number;
}

export const GradientText: React.FC<GradientTextProps> = ({
  text,
  size = 24,
  textStyle,
}) => {
  return (
    <MaskedView
      maskElement={
        <Text style={[styles.maskStyle, { fontSize: size }, textStyle]}>
          {text}
        </Text>
      }
    >
      <LinearGradient
        colors={[
          colors.textLinearGradientColor.firstColor,
          colors.textLinearGradientColor.secondColor,
          colors.textLinearGradientColor.thirdColor,
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientStyle}
      >
        <Text style={[styles.textStyle, { fontSize: size }, textStyle]}>
          {text}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
};

const styles = StyleSheet.create({
  maskStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  gradientStyle: { alignItems: 'center' },
  textStyle: {
    opacity: 0,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
});

export default GradientText;
