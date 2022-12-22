import React from 'react';
import { Button as PaperButton, TouchableRipple } from 'react-native-paper';
import {
  View,
  Text,
  Button,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';

export enum ButtonVariants {
  outlined_action = 'outlined_action',
  color_filled_action = 'color_filled_action',
  gradient_filled_action = 'gradient_filled_action',
}
/* eslint-disable-next-line */
// type ReactPaperButtonProps = React.ComponentProps<typeof Button>
export interface ZButtonProps {
  variant: 'color_filled_action' | 'outlined_action' | 'gradient_filled_action';
  text: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  gradientColors?: (string | number)[];
  textStyle?: StyleProp<TextStyle>;
}

export const ZButton: React.FC<ZButtonProps> = ({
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
          style={[
            {
              paddingVertical: 17,
              width: '100%',
              borderColor: colors.primaryButtonBorderColor.color,
              borderRadius: 16,
              borderWidth: 1,
            },
            style,
          ]}
        >
          <Text
            style={[
              { alignSelf: 'center', fontSize: 18, color: 'white' },
              fontConfig.default.mulishBold,
            ]}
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
          style={[
            {
              paddingVertical: 14,
              paddingHorizontal: 17,
              backgroundColor: colors.secondaryButtonBackgroundColor.color,
              borderRadius: 16,
            },
            style,
          ]}
        >
          <Text
            style={[
              {
                alignSelf: 'center',
                fontSize: 10,
                color: colors.zonoWhite.color,
              },
              fontConfig.default.mulishBold,
              textStyle,
            ]}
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
          style={[{ width: '100%', borderRadius: 16 }, style]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 1 }}
        >
          <TouchableRipple
            onPress={onPress}
            // rippleColor={colors.rippleEffectColor.color}
            borderless
            style={[
              {
                paddingVertical: 14,
                paddingHorizontal: 17,
                // backgroundColor: colors.teritiaryButtonBackgroundColor.firstcolor,
                // borderColor: colors.primaryButtonBorderColor.color,
                borderRadius: 10,
                // marginTop:'80%'
                // borderWidth: 1,
                // alignItems: 'stretch'
              },
              style,
            ]}
          >
            <Text
              style={[
                {
                  alignSelf: 'center',
                  fontSize: 18,
                  // borderRadius: 16,

                  // paddingBottom:19,
                  // paddingTop:16,
                  // paddingLeft:144,
                  // paddingRight:144,
                  color: colors.zonoWhite.color,
                },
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

// export default ZButton;
