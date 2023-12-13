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
        includeStatus: true,
        startDate: moment().subtract(30, 'days').format('YYYY-MM-DD'),
        endDate: moment().format('YYYY-MM-DD'),
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
      },
    });
  }, [selectedPrincipal]);

  const summaryData = React.useMemo(
    () => ({
      totalOrders: summaryResponse?.data?.totalRecords?.toString() ?? '0',
      totalOrderValue: summaryResponse?.data?.totalOrderValue ?? '0',
      totalAmountSaved: summaryResponse?.data?.totalAmountSaved ?? '0',
      totalInvoicedValue: summaryResponse?.data?.invoicedTotalAmount ?? '0',
      totalInvoicedQty: summaryResponse?.data?.invoicedTotalQuantity ?? '0',
    }),
    [summaryResponse]
  );

  const cards = React.useMemo(
    () => [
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
        subText: Strings.FOR_X_QUNTITY.replace(
          'X',
          summaryData.totalInvoicedQty
        ),
      },
    ],
    [summaryData]
  );

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {cards.map((summary) => (
        <OrderSummaryCard {...summary} />
      ))}
    </ScrollView>
  );
};
