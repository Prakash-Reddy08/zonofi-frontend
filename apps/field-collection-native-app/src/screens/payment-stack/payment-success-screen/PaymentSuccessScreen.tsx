import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import {
  ButtonStack,
  TransactionDetailsCard,
} from '@zonofi/field-collection-payment-stack';
import { currencyFormat, Strings } from '@zonofi/helpers';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import { fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';

export const PaymentSuccessScreen: React.FC<
  PaymentStackNavProps<'PaymentSuccessScreen'>
> = ({ route, navigation }) => {
  const MOCK_AMOUNT = 5000;
  const MOCK_DATE_TIME = 'April 11, 2022 At 9:37 Am';
  return (
    <GradientView style={styles.container}>
      <SvgAsset SVGComponent={SVGS.CircularTick} height={150} width={180} />
      <Text style={styles.boldText}>{currencyFormat.format(MOCK_AMOUNT)}</Text>
      <Text style={styles.lightText}>{MOCK_DATE_TIME}</Text>
      <TransactionDetailsCard />
      <ButtonStack
        primaryText={Strings.COLLECT_PAYMENT}
        onPressPrimary={() => void {}}
        secondaryText={Strings.RECORD_CHECKIN}
        onPressSecondary={() => void {}}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 0,
  },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 42,
    color: colors.white.color,
  },
  lightText: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 14,
    color: colors.white.color,
  },
});
