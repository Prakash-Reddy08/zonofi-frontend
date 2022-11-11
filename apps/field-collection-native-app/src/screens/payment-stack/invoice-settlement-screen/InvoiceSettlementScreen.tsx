import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import { fontConfig } from '@zonofi/zono-money-design-system';
import _ from 'lodash';
import {
  ButtonInvoiceScreen,
  RetailerInfoCard,
  UnpaidInvoiceList,
} from '@zonofi/field-collection-payment-stack';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import {
  getAmountPaid,
  getSelectedCustomerInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const InvoiceSettlementScreen: React.FC<
  PaymentStackNavProps<'InvoiceSettlementScreen'>
> = ({ route, navigation }) => {
  const customerInfo = useAppSelector(getSelectedCustomerInfo);
  const totalAmount = useAppSelector(getAmountPaid);

  const navigateToPaymentScreen = () => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: route?.params?.editPayment
        ? FIELD_COLLECTION_ROUTES.MANUAL_PAYMENT_SCREEN
        : FIELD_COLLECTION_ROUTES.QR_PAYMENT_SCREEN,
    });
  };

  const navigateToPaymentInputScreen = () => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: FIELD_COLLECTION_ROUTES.PAYMENT_INPUT_SCREEN,
    });
  };

  return (
    <GradientView>
      <RetailerInfoCard
        mobileNumber={customerInfo?.phone}
        retailerAdd={customerInfo?.address}
        retailerName={customerInfo?.companyName}
      />

      <View style={styles.enteredAmountContainer}>
        <View style={styles.flexColumn}>
          <Text style={styles.amount}>
            {Strings.AMOUNT_RUPPES.replace('X', totalAmount.toLocaleString())}
          </Text>
          <Text style={styles.lightText}>{Strings.ENTERED_AMOUNT}</Text>
        </View>
        <TouchableOpacity
          style={styles.change}
          onPress={navigateToPaymentInputScreen}
        >
          <Text style={styles.lightText}>{Strings.CHANGE}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.flex1}>
        <Text style={styles.settledInvoice}>
          {Strings.SELECT_INVOICE_SETTLE}
        </Text>
        <UnpaidInvoiceList
          enteredAmount={totalAmount}
          customerInfo={customerInfo}
        />
        <ButtonInvoiceScreen
          editPayment={route?.params?.editPayment}
          navigate={navigateToPaymentScreen}
        />
      </View>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  settledInvoice: {
    ...fontConfig.default.circularStdBold,
    fontSize: 20,
    color: colors.white.color,
    marginVertical: hp(2.5),
  },
  flex1: { flex: 1 },
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  amount: {
    ...fontConfig.default.circularStdBold,
    fontSize: 28,
    color: colors.white.color,
  },
  flexColumn: { flexDirection: 'column' },
  enteredAmountContainer: {
    flexDirection: 'row',
    backgroundColor: colors.charlestonGrey.color,
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    borderRadius: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  change: {
    backgroundColor: colors.arsenic.color,
    paddingHorizontal: wp(6.5),
    paddingVertical: hp(1.3),
    borderRadius: 6,
  },
});
