import React from 'react';
import {
  StyleProp,
  Text,
  TextStyle,
  View,
  ViewStyle,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import _ from 'lodash';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

// import { colors as designColors } from '@zonofi/design-system';

/* eslint-disable-next-line */
export interface GradientTextProps {
  text: string | undefined;
}

export const GradientText: React.FC<GradientTextProps> = ({ text }) => {
  return (
    <MaskedView
      maskElement={
        <Text style={styles.maskStyle}>
          {text}
          Hello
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
        <Text style={styles.textStyle}>
          {text}
          Hello
        </Text>
      </LinearGradient>
    </MaskedView>
  );
};

const styles = StyleSheet.create({
  maskStyle: {
    fontSize: 32,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  gradientStyle: { alignItems: 'center' },
  textStyle: {
    fontSize: 32,
    opacity: 0,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
});

export default GradientText;
