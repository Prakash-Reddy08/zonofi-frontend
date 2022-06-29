import { fontConfig, LoadingSpinner } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { areNil, Strings } from '@zonofi/helpers';
import {
  CustomersEntity,
  selectUnpaidInvoiceItems,
  useGetInvoiceDetailsBySellerMutation,
} from '@zonofi/store';
import _ from 'lodash';
import moment from 'moment';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { InvoiceDetailsCard } from '../invoice-details-card/invoice-details-card';

/* eslint-disable-next-line */
export interface UnpaidInvoiceCardListProps {
  customerInfo: CustomersEntity;
  navigate: () => void;
}

export const UnpaidInvoiceCardList: React.FC<UnpaidInvoiceCardListProps> = ({
  customerInfo,
  navigate,
}) => {
  const dispatch = useDispatch();
  const [fetch, response] = useGetInvoiceDetailsBySellerMutation();
  const args = [
    customerInfo,
    customerInfo.lastPayment,
    customerInfo.lastPayment?.buyerWorkspaceId,
    customerInfo.sellerWorkspaceId,
  ];

  React.useEffect(() => {
    if (!areNil(args)) {
      fetch({
        buyerWorkspaceId: customerInfo?.lastPayment?.buyerWorkspaceId,
        sellerWorkspaceId: customerInfo?.sellerWorkspaceId,
        invoiceStatus: 'UD',
      });
    }
  }, [customerInfo]);

  const onItemPress = (docNumber: string, invoiceAmount: number) => {
    dispatch(selectUnpaidInvoiceItems([{ docNumber, invoiceAmount }]));
    navigate();
  };

  return response.isLoading ? (
    <LoadingSpinner size={'large'} />
  ) : !_.isEmpty(response?.data?.invoices) ? (
    <View>
      {response?.data?.invoices.slice(0, 2).map((value, index) => (
        <InvoiceDetailsCard
          dueDays={5}
          invoiceAmount={value.invoiceAmount.toLocaleString()}
          invoiceDate={moment(value.invoiceDate).format('Do MMM YY')}
          invoiceNumber={value.referenceInvoiceNumber}
          type={index === 0 ? 'now' : 'next'}
          onPress={() => {
            onItemPress(value.referenceInvoiceNumber, value.invoiceAmount);
          }}
        />
      ))}
    </View>
  ) : (
    <Text style={styles.text}>{Strings.NO_UNPAID_INVOICES}</Text>
  );
};

const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
  },
});
