import React from 'react';
import { Button as PaperButton, TouchableRipple } from 'react-native-paper';
import {
  Text,
  StyleProp,
  ViewStyle,
  TextStyle,
  StyleSheet,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

export enum ButtonVariants {
  outlined_action = 'outlined_action',
  color_filled_action = 'color_filled_action',
  gradient_filled_action = 'gradient_filled_action',
}
/* eslint-disable-next-line */
// type ReactPaperButtonProps = React.ComponentProps<typeof Button>
export interface ButtonProps {
  variant: 'color_filled_action' | 'outlined_action' | 'gradient_filled_action';
  text: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  gradientColors?: (string | number)[];
  textStyle?: StyleProp<TextStyle>;
}

export const Button: React.FC<ButtonProps> = ({
  variant,
  text,
  onPress,
  style,
  gradientColors,
  textStyle,
}) => {
  switch (variant) {
    case ButtonVariants.outlined_action:
      return (
        <TouchableRipple
          onPress={onPress}
          rippleColor={colors.rippleEffectColor.color}
          borderless
          style={[styles.primaryBtnColor, style]}
        >
          <Text
            style={[styles.textStyle, fontConfig.default.mulishBold, textStyle]}
          >
            {text}
          </Text>
        </TouchableRipple>
      );
    case ButtonVariants.color_filled_action:
      return (
        <TouchableRipple
          onPress={onPress}
          rippleColor={colors.rippleEffectColor.color}
          borderless
          style={[styles.ButtonVariantsFilled, style]}
        >
          <Text
            style={[styles.textStyle, fontConfig.default.mulishBold, textStyle]}
          >
            {text}
          </Text>
        </TouchableRipple>
      );
    case ButtonVariants.gradient_filled_action:
      return (
        <LinearGradient
          colors={
            !_.isUndefined(gradientColors) ? gradientColors : ['black', 'white']
          }
          style={[styles.linearGradientStyle, style]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 1 }}
        >
          <TouchableRipple
            onPress={onPress}
            rippleColor={colors.rippleEffectColor.color}
            borderless
            style={[styles.touchableRippleChg, style]}
          >
            <Text
              style={[
                styles.textStyle,
                fontConfig.default.mulishBold,
                textStyle,
              ]}
            >
              {text}
            </Text>
          </TouchableRipple>
        </LinearGradient>
      );
    default:
      return <PaperButton>{text}</PaperButton>;
  }
};

const styles = StyleSheet.create({
  primaryBtnColor: {
    paddingVertical: 17,
    width: '100%',
    borderColor: colors.primaryButtonBorderColor.color,
    borderRadius: 16,
    borderWidth: 1,
  },
  ButtonVariantsFilled: {
    paddingVertical: 14,
    paddingHorizontal: 17,
    backgroundColor: colors.secondaryButtonBackgroundColor.color,
    borderRadius: 16,
  },
  textStyle: {
    alignSelf: 'center',
    fontSize: 18,
    color: colors.zonoWhite.color,
  },
  touchableRippleChg: {
    paddingVertical: 14,
    paddingHorizontal: 17,
    borderRadius: 16,
  },
  linearGradientStyle: { width: '100%', borderRadius: 16 },
});
