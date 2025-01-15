import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetInvoiceListQuery,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useMemo, useRef } from 'react';
import { View } from 'react-native';
import { Toast } from '../common';
import { SortDirection } from '../constants';
import { InvoiceDownloadModal } from '../quick-links-stack';
import { globalStyles } from '../styles';
import { DateRangeInString } from '../types';
import { LatestInvoiceCard } from './latest-invoice-card';
import { LatestOrderCard } from './latest-order-card';

interface OrdersAndDashboardInfoProps {
  navigateToOrders: () => void;
  navigateToOrderDetails: (orderId: string, customerId?: string) => void;
  navigateToInvoices: () => void;
}

export const OrdersAndDashboardInfo: React.FC<OrdersAndDashboardInfoProps> = ({
  navigateToInvoices,
  navigateToOrders,
  navigateToOrderDetails,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [fetchLatestOrder, fetchLatestOrderResponse] = useListOrdersMutation();
  const [fetchInvoice, invoiceResponse] = useLazyGetInvoiceListQuery();

  const downloadRef = useRef<BottomSheetModal>(null);

  const dateRange: DateRangeInString = {
    startDate: moment().subtract(30, 'days').format().toString(),
    endDate: moment().endOf('day').format().toString(),
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchLatestOrder({
        params: {
          customerWorkspaceId: selectedPrincipal.workspaceId,
          workspaceId: selectedPrincipal.principalWorkspaceId,
        },
        body: {
          workspaceId: selectedPrincipal.principalWorkspaceId,
          customerId: selectedPrincipal.inviteId,
          pageNo: 1,
          pageSize: 1,
          skip: 1,
          sortBy: 'orderDate',
          sortDirection: 'DESC',
          includeSummary: true,
          includeInvoice: true,
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
          includeStatus: true,
          filterModel: {
            cfaIds: [],
            headDivisionIds: [],
            status: [],
          },
          ...dateRange,
        },
      });

      fetchInvoice({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        inviteId: selectedPrincipal?.inviteId,
        pageNo: 1,
        pageSize: 1,
        sortBy: 'invoiceDate',
        sortDirection: SortDirection.DESCENDING,
        startDate: `${moment(dateRange.startDate).format(
          'YYYY-MM-DD'
        )} 00:00:00`,
        endDate: `${moment(dateRange.endDate).format('YYYY-MM-DD')} 23:59:59`,
      });
    }, [selectedPrincipal])
  );

  const latestInvoice = useMemo(
    () => invoiceResponse?.data?.invoices[0],
    [invoiceResponse?.data]
  );

  const latestOrder = useMemo(
    () => fetchLatestOrderResponse?.data?.order[0],
    [fetchLatestOrderResponse?.data]
  );

  return (
    <React.Fragment>
      <View style={[globalStyles.mH16, globalStyles.pB14]}>
        <LatestOrderCard
          orderItem={latestOrder && latestOrder}
          isLatest={true}
          isLoading={fetchLatestOrderResponse?.isLoading}
          onLatestPress={navigateToOrders}
          onPress={navigateToOrderDetails}
          containerStyles={[
            globalStyles.borderRd16,
            { borderWidth: 0, borderColor: 'transparent' },
          ]}
        />
        <LatestInvoiceCard
          invoiceItem={latestInvoice}
          isLoading={invoiceResponse?.isLoading}
          onLatestPress={navigateToInvoices}
          onDownloadPress={() => {
            downloadRef?.current?.present();
          }}
        />
      </View>
      <InvoiceDownloadModal
        ref={downloadRef}
        invoices={[
          {
            invoiceId: latestInvoice?.id,
            docNumber: latestInvoice?.docNumber,
          },
        ]}
      />
      <Toast />
    </React.Fragment>
  );
};
