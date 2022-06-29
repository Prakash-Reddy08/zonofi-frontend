import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import { fontConfig } from '@zonofi/design-system';
import moment from 'moment';
import _ from 'lodash';
import {
  PaymentCollectionButton,
  RetailerInfoCard,
  UnpaidInvoiceList,
} from '@zonofi/field-collection-payment-stack';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';

export const InvoiceSettlementScreen: React.FC<
  PaymentStackNavProps<'InvoiceSettlementScreen'>
> = ({ route, navigation }) => {
  const MOCK_DATA = {
    sellerName: 'Amaresh Interiors',
    sellerAdd: 'Banjara Hills, Road No.11',
    mobileNumber: '8889990000',
    amount: 5000,
  };

  const LIST = [
    {
      id: '1',
      amount: 2000,
      invoiceNumber: '112225567',
      date: moment(),
      days: 20,
    },
    {
      id: '2',
      amount: 2000,
      invoiceNumber: '112225567',
      date: moment().subtract(1, 'days'),
      days: 20,
    },
    {
      id: '3',
      amount: 2000,
      invoiceNumber: '112225567',
      date: moment().subtract(2, 'days'),
      days: 20,
    },
    {
      id: '4',
      amount: 1000,
      invoiceNumber: '112225567',
      date: moment(),
      days: 20,
    },
    {
      id: '5',
      amount: 6000,
      invoiceNumber: '112225567',
      date: moment().subtract(3, 'days'),
      days: 20,
    },
  ];

  const sortedList = _.orderBy(
    LIST,
    (val) => {
      return moment(val.date).format('YYYYMMDD');
    },
    ['desc']
  );

  const navigateToQRPaymentScreen = (paymentRequestId: string) => {
    navigation.navigate(FIELD_COLLECTION_ROUTES.QR_PAYMENT_SCREEN, {
      paymentRequestId: paymentRequestId,
    });
  };

  return (
    <GradientView>
      <RetailerInfoCard
        mobileNumber={MOCK_DATA.mobileNumber}
        retailerAdd={MOCK_DATA.sellerAdd}
        retailerName={MOCK_DATA.sellerName}
      />

      <View style={styles.enteredAmountContainer}>
        <View style={styles.flexColumn}>
          <Text style={styles.amount}>
            {Strings.AMOUNT_RUPPES.replace('X', '5,000')}
          </Text>
          <Text style={styles.lightText}>{Strings.ENTERED_AMOUNT}</Text>
        </View>
        <TouchableOpacity style={styles.change}>
          <Text style={styles.lightText}>{Strings.CHANGE}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.flex1}>
        <Text style={styles.settledInvoice}>
          {Strings.SELECT_INVOICE_SETTLE}
        </Text>
        <UnpaidInvoiceList enteredAmount={5000} list={sortedList} />
        <PaymentCollectionButton navigate={navigateToQRPaymentScreen} />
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
