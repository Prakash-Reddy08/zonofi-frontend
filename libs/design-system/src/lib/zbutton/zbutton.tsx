import React from 'react';
import { Button as PaperButton, TouchableRipple } from 'react-native-paper';
import { View, Text, Button, StyleProp, ViewStyle } from 'react-native';
import { colors, fontConfig } from '@zonofi/design-system';

export enum ButtonVariants {
  outlined_action = 'outlined_action',
  color_filled_action = 'color_filled_action',
}
/* eslint-disable-next-line */
// type ReactPaperButtonProps = React.ComponentProps<typeof Button>
export interface ZButtonProps {
  variant: 'color_filled_action' | 'outlined_action';
  text: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>
}

export const ZButton: React.FC<ZButtonProps> = ({ variant, text, onPress,style }) => {
  switch (variant) {
    case ButtonVariants.outlined_action:
      return (
        <TouchableRipple
          onPress={onPress}
          rippleColor={colors.rippleEffectColor.color}
          borderless
          style={[{
            paddingVertical: 17,
            width: '100%',
            borderColor: colors.primaryButtonBorderColor.color,
            borderRadius: 16,
            borderWidth: 1,
          },style]}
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
          style={[{
            paddingVertical: 14,
            paddingHorizontal: 17,
            backgroundColor: colors.secondaryButtonBackgroundColor.color,
            borderRadius: 16,
          },style]}
        >
          <Text
            style={[
              {
                alignSelf: 'center',
                fontSize: 10,
                color: colors.zonoWhite.color,
              },
              fontConfig.default.mulishBold,
            ]}
          >
            {text}
          </Text>
        </TouchableRipple>
      );
    default:
      return <PaperButton>{text}</PaperButton>;
  }
};

// export default ZButton;
