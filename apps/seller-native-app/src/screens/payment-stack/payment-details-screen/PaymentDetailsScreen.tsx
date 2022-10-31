import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import {
  PaidInvoiceList,
  PaymentDetailsCard,
  PaymentGroupButton,
} from '@zonofi/seller-payment-stack';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/zono-money-helpers';

export const PaymentDetailsScreen: React.FC<
  PaymentStackNavProps<'PaymentDetailsScreen'>
> = ({ navigation, route }) => {
  const paymentId = route?.params?.paymentId;
  return (
    <GradientView>
      <PaymentDetailsCard paymentId={paymentId} />
      <View style={styles.textView}>
        <Text style={styles.text}>{Strings.PAID_INVOICES}</Text>
      </View>
      <PaidInvoiceList paymentId={paymentId} />
      <PaymentGroupButton />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.medium,
    fontSize: 20,
    color: colors.white.color,
  },
  textView: {
    marginLeft: wp(3),
    marginVertical: hp(1),
  },
});
