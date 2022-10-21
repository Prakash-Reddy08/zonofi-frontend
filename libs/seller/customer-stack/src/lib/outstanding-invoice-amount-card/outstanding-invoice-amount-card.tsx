import { Button, fontConfig } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  getFormattedAmount,
  getFormattedDate,
  getFormattedString,
} from '@zonofi/seller-utilities';
import { Divider } from 'react-native-paper';
import {
  useLazyGetCustomerInvoicesQuery,
  useLazyGetPaymentLinkQuery,
} from '@zonofi/seller-rtk-store';
import { shareMessage } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface OutstandingInvoiceAmountCardProps {}

export const OutstandingInvoiceAmountCard: React.FC<
  OutstandingInvoiceAmountCardProps
> = ({}) => {
  const [request, response] = useLazyGetCustomerInvoicesQuery();
  const [paymentRequest, paymentResponse] = useLazyGetPaymentLinkQuery();
  useEffect(() => {
    request({
      sellerWorkspaceId: '22e26c32-f77a-4f33-b3f9-d3732dc91c2e',
      inviteId: '61fa2e63-aa05-47c8-992f-4e31b13719c4',
      includeDueInvoice: true,
      includeInvoiceDetails: true,
      includeLastPayment: true,
    });
  }, []);
  const customerDetails = response?.data?.customers[0];
  const formattedInvoiceAmountDate = `${getFormattedAmount(
    customerDetails?.lastPayment?.amountPaid
  )} on ${getFormattedDate(
    customerDetails?.lastPayment?.paymentDate.toString(),
    'short-simple'
  )}`;
  useEffect(() => {
    paymentRequest({
      workspaceId: 'dd1c8978-919a-4faf-8780-a7f1a80d52c7',
      inviteId: '1e699fe3-5d09-4aad-b462-f8f6552d3f14',
    });
  }, []);

  const EMPTY = '-';
  const message = `${Strings.MESSAGE.replace(
    'X',
    paymentResponse?.data?.linkURL ?? EMPTY
  )}`;
  return (
    <View style={styles.detailsContainer}>
      <Text style={styles.regularText18}>
        {getFormattedString(customerDetails?.dueInvoice?.customerName)}
      </Text>
      <Divider style={styles.divider} />
      <View style={styles.invoiceInfoContainer}>
        <View style={{ paddingLeft: 20, paddingRight: 50 }}>
          <Text style={styles.mediumText10}>
            {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
          </Text>
          <Text style={styles.boldText18}>
            {getFormattedAmount(customerDetails?.outStandingBalance)}
          </Text>
        </View>
        <View>
          <Text style={styles.mediumText10}>
            {Strings.LAST_INVOICE_AMT_DATE.toLocaleUpperCase()}
          </Text>
          <Text style={styles.boldText18}>{formattedInvoiceAmountDate}</Text>
        </View>
      </View>
      <Button
        variant={'gradient'}
        text={Strings.SHARE_PAYMENT}
        onPress={() => {
          shareMessage(message);
        }}
        outerStyle={{ paddingHorizontal: 25, paddingBottom: 15 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  detailsContainer: {
    backgroundColor: colors.darkGunmetal.primary,
    marginBottom: 15,
    // paddingHorizontal: wp(5),
    // marginHorizontal: wp(-3),
    // paddingVertical: hp(2.5),
  },
  regularText18: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
    paddingLeft: 20,
    paddingVertical: 20,
  },
  mediumText10: {
    ...fontConfig.default.medium,
    fontSize: 10,
    color: colors.metallicSilver.primaryShade,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginHorizontal: 12,
  },
  invoiceInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingBottom: 30,
    paddingTop: 15,
  },
  boldText18: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
