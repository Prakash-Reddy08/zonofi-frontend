import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  ButtonStack,
  TransactionDetailsCard,
} from '@zonofi/field-collection-payment-stack';
import { currencyFormat, Strings } from '@zonofi/helpers';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import { fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import moment from 'moment';

export const PaymentSuccessScreen: React.FC<
  PaymentStackNavProps<'PaymentSuccessScreen'>
> = ({ route, navigation }) => {
  const MOCK_AMOUNT = 5000;
  const MOCK_DATE_TIME = '2022-06-08T04:55:01.000Z';

  return (
    <GradientView style={styles.container}>
      <View style={styles.center}>
        <SvgAsset SVGComponent={SVGS.CircularTick} height={150} width={180} />
        <Text style={styles.boldText}>
          {currencyFormat.format(MOCK_AMOUNT)}
        </Text>
        <Text style={styles.lightText}>
          {`${moment(MOCK_DATE_TIME).format('MMMM DD, YYYY')} at ${moment(
            MOCK_DATE_TIME
          ).format('hh:mm a')}`}
        </Text>
      </View>
      <TransactionDetailsCard />
      <ButtonStack
        primaryText={Strings.COLLECT_PAYMENT}
        onPressPrimary={() => {}}
        secondaryText={Strings.RECORD_CHECKIN}
        onPressSecondary={() => {}}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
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
  center: {
    alignItems: 'center',
  },
});
