import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import {
  Button,
  colors,
  fontConfig,
  GradientView,
} from '@zonofi/seller-design-system';
import {
  CustomerPaymentDetailsCard,
  CustomerPaymentList,
  PaymentSummaryCard,
} from '@zonofi/seller-payment-stack';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { DatePicker } from '@zonofi/shared';

export const PaymentsScreen: React.FC<
  PaymentStackNavProps<'PaymentsScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <DatePicker />
      <PaymentSummaryCard />
      <View style={styles.textView}>
        <Text style={styles.text}>{Strings.ALL_PAYMENTS}</Text>
      </View>
      <CustomerPaymentList navigate={() => {}} />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
  },
  textView: {
    marginLeft: wp(3),
    marginVertical: hp(1),
  },
});
