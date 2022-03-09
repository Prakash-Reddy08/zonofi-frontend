import { colors, fontConfig, ToastComponent } from '@zonofi/design-system';
import { ErrorVariants, OtpStatus, Strings } from '@zonofi/helpers';
import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface OneTimePasswordToastProps {
  variant: ErrorVariants.DANGER | ErrorVariants.SUCCESS | ErrorVariants.WARNING;
  openToast: boolean;
  dismiss: () => void
  delay: number
  attempts: number
}

export const OneTimePasswordToast: React.FC<OneTimePasswordToastProps> = ({
  variant,
  openToast,
  dismiss,
  delay,
  attempts
}) => {
  const variantToColors = (variant: string) => {
    switch (variant) {
      case ErrorVariants.DANGER:
        return [
          colors.redLinearGradient.firstRedColor,
          colors.redLinearGradient.secondRedColor,
        ];
      case ErrorVariants.SUCCESS:
        return [
          colors.greenLinearGradient.firstGreenColor,
          colors.greenLinearGradient.secondGreenColor,
        ];
      case ErrorVariants.WARNING:
        return [
          colors.yellowLinearGradient.firstYellowColor,
          colors.yellowLinearGradient.secondYellowColor,
        ];
      default:
        return [
          colors.greenLinearGradient.firstGreenColor,
          colors.greenLinearGradient.secondGreenColor,
        ];
    }
  };

  const variantToContent = (variant: string) => {
    switch (variant) {
      case ErrorVariants.DANGER:
        return {
          headerText: OtpStatus.INCORRECT_OTP,
          bodyText: Strings.INCORRECT_OTP_ENTERED,
        };
      case ErrorVariants.SUCCESS:
        return {
          headerText: OtpStatus.OTP_RESENT,
          bodyText: Strings.NEW_OTP_GENERATED,
        };
      case ErrorVariants.WARNING:
        return {
          headerText: OtpStatus.WARNING_OTP,
          bodyText: Strings.ATTEMPTS_REMAINING.replace('x', attempts.toString()),
        };
      default:
        return {
          headerText: OtpStatus.OTP_RESENT,
          bodyText: Strings.NEW_OTP_GENERATED,
        };
    }
  };

  return (
    <ToastComponent
      borderRadius={10}
      colors={variantToColors(variant)}
      delay={delay}
      trigger={openToast}
    >
      <View style={styles.container}>
        <View style={styles.leftContainer}>
          <Text style={styles.headerText}>
            {variantToContent(variant).headerText}
          </Text>
          <Text style={styles.bodyText}>
            {variantToContent(variant).bodyText}
          </Text>
        </View>
        <TouchableOpacity style={styles.rightContainer} onPress={dismiss}>
          <Text style={styles.dimissText}>{Strings.DISMISS}</Text>
        </TouchableOpacity>
      </View>
    </ToastComponent>
  );
};

export default OneTimePasswordToast;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 0,
    alignItems: 'center',
    padding: 20,
  },
  leftContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    flex: 1,
  },
  rightContainer: {
    alignItems: 'center',
  },
  headerText: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    lineHeight: 20,
    letterSpacing: 1.2,
    color: colors.zonoWhite.opacity70,
  },
  bodyText: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    lineHeight: 20,
    color: colors.zonoWhite.color,
  },
  dimissText: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    lineHeight: 20,
    letterSpacing: 1.2,
    color: colors.zonoWhite.color,
  },
});
