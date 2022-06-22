import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  LinearBackgroundWrapper,
  SvgAsset,
  SVGS,
} from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  BottomButtonsCard,
  PaymentSummary,
} from '@zonofi/field-collection-payment-stack';
import { Strings } from '@zonofi/helpers';

export const PaymentSuccessScreen: React.FC<
  PaymentStackNavProps<'PaymentSuccessScreen'>
> = ({ route, navigation }) => {
  return (
    <LinearBackgroundWrapper style={styles.container}>
      <PaymentSummary />
      <BottomButtonsCard
        gradientButtonText={Strings.COLLECT_PAYMENT}
        triggerGradientButton={() => void {}}
        simpleButtonText={Strings.RECORD_CHECKIN}
        triggerSimpleButton={() => void {}}
      />
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    height: hp(100),
    justifyContent: 'space-between',
  },
});
