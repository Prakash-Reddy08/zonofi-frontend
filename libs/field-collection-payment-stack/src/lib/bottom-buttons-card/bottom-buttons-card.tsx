import { Button, ButtonVariants } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import React from 'react';
import { View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface BottomButtonsCardProps {
  gradientButtonText: string;
  triggerGradientButton: () => void;
  simpleButtonText: string;
  triggerSimpleButton: () => void;
}

export const BottomButtonsCard: React.FC<BottomButtonsCardProps> = ({
  gradientButtonText,
  triggerGradientButton,
  simpleButtonText,
  triggerSimpleButton,
}) => {
  return (
    <View
      style={{
        backgroundColor: colors.darkTintedGrey.color,
        width: wp(100),
        paddingVertical: hp(1),
      }}
    >
      <Button
        variant={ButtonVariants.gradient_filled_action}
        gradientColors={[
          colors.redVioletLinearGradient.firstColor,
          colors.redVioletLinearGradient.secondColor,
        ]}
        text={gradientButtonText}
        onPress={triggerGradientButton}
      />
      <Button
        variant={ButtonVariants.color_filled_action}
        style={{ backgroundColor: colors.charlestonGrey.color }}
        text={simpleButtonText}
        onPress={triggerSimpleButton}
      />
    </View>
  );
};

export default BottomButtonsCard;
