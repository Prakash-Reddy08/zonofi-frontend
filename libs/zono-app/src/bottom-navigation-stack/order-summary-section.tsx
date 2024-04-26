import React, { useEffect } from 'react';
import { colors } from '../styles';
import { ScrollView } from 'react-native';
import { Strings } from '../constants';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { getCalculatedAmount } from '../helpers';
import moment from 'moment';
import { OrderSummaryCard } from './order-summary-card';

export const OrderSummarySection: React.FC = () => {
  const [fetchOrderSummary, summaryResponse] = useListOrdersMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  useEffect(() => {
    fetchOrderSummary({
      params: {
        customerWorkspaceId: selectedPrincipal.id,
        workspaceId: selectedPrincipal.principalWorkspaceId,
        sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
      },
      body: {
        workspaceId: selectedPrincipal.principalWorkspaceId,
        customerId: selectedPrincipal.inviteId,
        pageNo: 1,
        skip: 1,
        pageSize: 10,
        sortBy: 'orderDate',
        sortDirection: 'DESC',
        includeSummary: true,
        includeInvoice: true,
        startDate: moment().subtract(30, 'days').format().toString(),
        endDate: moment().format().toString(),
      },
    });
  }, [selectedPrincipal]);

  const summaryData = {
    totalOrders: summaryResponse?.data?.totalRecords?.toString() ?? '0',
    totalOrderValue: summaryResponse?.data?.totalOrderValue ?? '0',
    totalAmountSaved: summaryResponse?.data?.totalAmountSaved ?? '0',
    totalInvoicedValue: summaryResponse?.data?.invoicedTotalAmount ?? '0',
    totalInvoicedQty: summaryResponse?.data?.invoicedTotalQuantity ?? '0',
  };

  const cards = [
    {
      headerText: Strings.TOTAL_ORDER_VAL,
      amount: getCalculatedAmount(summaryData.totalOrderValue),
      subText: Strings.FOR_X_ORDERS.replace('X', summaryData.totalOrders),
    },
    {
      headerText: Strings.TOTAL_SAVINGS,
      amount: getCalculatedAmount(summaryData.totalAmountSaved),
      subText: Strings.ORDER_SAVE,
      amountColor: colors['lightTheme'].cashyGreen,
      subTextColor: colors['lightTheme'].cashyGreen,
    },
    {
      headerText: Strings.TOTAL_INVOICED,
      amount: getCalculatedAmount(summaryData.totalInvoicedValue),
      subText: Strings.FOR_X_QUNTITY.replace('X', summaryData.totalInvoicedQty),
    },
  ];

  return (
    <ScrollView
      horizontal
      contentContainerStyle={{ paddingBottom: 10, paddingRight: 10 }}
      showsHorizontalScrollIndicator={false}
      style={{ overflow: 'visible' }}
    >
      {cards.map((summary) => (
        <OrderSummaryCard {...summary} />
      ))}
    </ScrollView>
  );
};
