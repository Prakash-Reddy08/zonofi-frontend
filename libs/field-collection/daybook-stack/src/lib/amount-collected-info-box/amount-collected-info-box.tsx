import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, ShimmerText } from '@zonofi/field-collection-design-system';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';
import { fontConfig } from '@zonofi/zono-money-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface AmountCollectedInfoBoxProps {
  amount: number;
  paymentMethod:
    | 'online'
    | 'cash'
    | 'cheque'
    | 'Paid Invoice Amount'
    | 'Unpaid Invoice Amount';
  isLoading?: boolean;
}
enum PaymentMethod {
  ONLINE = 'online',
  CASH = 'cash',
  CHEQUE = 'cheque',
  PAID_INVOICE_AMOUNT = 'Paid Invoice Amount',
  UNPAID_INVOICE_AMOUNT = 'Unpaid Invoice Amount',
}
export const AmountCollectedInfoBox: React.FC<AmountCollectedInfoBoxProps> = ({
  amount,
  paymentMethod,
  isLoading = false,
}) => {
  const ref = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    if (!isLoading) {
      ref.current?.show();
    } else {
      ref.current?.hide();
    }
  }, [isLoading]);

  const getPaymentMethod = (key: string) => {
    switch (key) {
      case PaymentMethod.CASH:
        return Strings.CASH;

      case PaymentMethod.ONLINE:
        return Strings.ONLINE;

      case PaymentMethod.PAID_INVOICE_AMOUNT:
        return Strings.PAID_INVOICE_AMOUNT;

      case PaymentMethod.UNPAID_INVOICE_AMOUNT:
        return Strings.UNPAID_INVOICE_AMOUNT;

      case PaymentMethod.CHEQUE:
        return Strings.CHEQUE;
      default:
        return '';
    }
  };

  return (
    <View
      style={
        paymentMethod === 'cash'
          ? styles.borderedContainer
          : paymentMethod === PaymentMethod.PAID_INVOICE_AMOUNT
          ? styles.rightBorder
          : styles.container
      }
    >
      <ShimmerText
        ref={ref}
        text={Strings.AMOUNT_RUPPES.replace('X', amount.toLocaleString())}
        textStyle={styles.medium14}
        shimmerStyle={styles.width20}
      />
      <Text style={styles.regular14}>{getPaymentMethod(paymentMethod)}</Text>
    </View>
  );
};
const styles = StyleSheet.create({
  flexColumn: { flexDirection: 'column' },
  container: {
    alignItems: 'center',
    paddingVertical: hp(2),
  },
  borderedContainer: {
    alignItems: 'center',
    borderStyle: 'solid',
    borderRightWidth: 1.5,
    borderLeftWidth: 1.5,
    borderRightColor: colors.slateGrey.color,
    borderLeftColor: colors.slateGrey.color,
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
  },
  medium14: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 18,
    color: colors.white.color,
  },
  regular14: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  width20: {
    width: wp(20),
  },
  rightBorder: {
    alignItems: 'center',
    borderStyle: 'solid',
    borderRightWidth: 1.5,
    borderRightColor: colors.slateGrey.color,
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
  },
});
