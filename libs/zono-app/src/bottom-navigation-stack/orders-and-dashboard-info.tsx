import { View } from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LatestInvoiceCard } from './latest-invoice-card';
import { LatestReturnCard } from './latest-return-card';
import { Toast } from '../common';
import { SortDirection } from '../constants';
import { LatestOrderCard } from './latest-order-card';
import {
  getLatestOrder,
  getLatestReturn,
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetReturnsMutation,
  useGetInvoicesMutation,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { globalStyles } from '../styles';
import { InvoiceDownloadModal } from '../order-stack';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

interface OrdersAndDashboardInfoProps {
  navigateToOrders: () => void;
  navigateToOrderDetails: (id: number) => void;
  navigateToReturns: () => void;
  navigateToReturnDetails: (id: number) => void;
  navigateToInvoices: () => void;
}

export const OrdersAndDashboardInfo: React.FC<OrdersAndDashboardInfoProps> = ({
  navigateToInvoices,
  navigateToOrders,
  navigateToReturns,
  navigateToOrderDetails,
  navigateToReturnDetails,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const latestOrder = useAppSelector(getLatestOrder);
  const latestReturn = useAppSelector(getLatestReturn);

  const [fetchLatestOrder, fetchLatestOrderResponse] = useListOrdersMutation();
  const [fetchLatestReturn, fetchLatestReturnResponse] =
    useGetReturnsMutation();
  const [fetchInvoice, invoiceResponse] = useGetInvoicesMutation();

  const [downloadType, setDownloadType] = useState<
    'order' | 'return' | 'invoice'
  >();
  const downloadRef = useRef<BottomSheetModal>(null);

  useEffect(() => {
    fetchLatestOrder({
      params: {
        customerWorkspaceId: selectedPrincipal.workspaceId,
        workspaceId: selectedPrincipal.principalWorkspaceId,
      },
      body: {
        workspaceId: selectedPrincipal.principalWorkspaceId,
        customerId: selectedPrincipal.inviteId,
        pageNo: 1,
        pageSize: 10,
        skip: 1,
        sortBy: 'orderDate',
        sortDirection: 'DESC',
        includeSummary: true,
        includeInvoice: true,
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
        includeStatus: true,
        startDate: moment().subtract(90, 'days').format('YYYY-MM-DD'),
        endDate: moment().format('YYYY-MM-DD'),
      },
    });

    const body = {
      includeProduct: false,
      includeSummary: false,
      includeImportSources: false,
      includeStatus: true,
      includecfaIds: false,
      pageNo: 1,
      pageSize: 1,
      sortBy: 'date',
      sortDirection: 'DESC',
      searchKeyword: '',
      customerId: selectedPrincipal.inviteId,
      userType: 'C',
      filters: {},
      startDate: moment().subtract(90, 'days').format('YYYY-MM-DD'),
      endDate: moment().format('YYYY-MM-DD'),
    };
    fetchLatestReturn({
      body: body,
      workSpaceId: selectedPrincipal?.principalWorkspaceId,
    });
    fetchInvoice({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      inviteId: selectedPrincipal?.inviteId,
      pageNo: 1,
      pageSize: 1,
      sortBy: 'invoiceDate',
      sortDirection: SortDirection.DESCENDING,
      startDate: `${moment()
        .subtract(30, 'days')
        .format('YYYY-MM-DD')} 00:00:00`,
      endDate: `${moment().format('YYYY-MM-DD')} 23:59:59`,
    });
  }, [selectedPrincipal]);

  const latestInvoice = useMemo(
    () => invoiceResponse?.data?.invoices[0],
    [invoiceResponse?.data]
  );

  return (
    <React.Fragment>
      <View style={[globalStyles.mH10, globalStyles.pB100]}>
        <LatestOrderCard
          orderItem={latestOrder && latestOrder}
          isLatest={true}
          isLoading={fetchLatestOrderResponse?.isLoading}
          onLatestPress={navigateToOrders}
          onPress={navigateToOrderDetails}
          onDownloadPress={() => {
            setDownloadType('order');
            downloadRef?.current?.present();
          }}
        />
        <LatestReturnCard
          isLatest={true}
          onLatestPress={navigateToReturns}
          isLoading={fetchLatestReturnResponse?.isLoading}
          onPress={navigateToReturnDetails}
          onDownloadPress={() => {
            setDownloadType('return');
            downloadRef?.current?.present();
          }}
        />
        <LatestInvoiceCard
          invoiceItem={latestInvoice}
          isLoading={invoiceResponse?.isLoading}
          onLatestPress={navigateToInvoices}
          onDownloadPress={() => {
            setDownloadType('invoice');
            downloadRef?.current?.present();
          }}
        />
      </View>
      <InvoiceDownloadModal
        ref={downloadRef}
        orderNo={
          downloadType === 'order'
            ? latestOrder?.orderMetaData?.refOrderNumber
            : downloadType === 'return'
            ? latestReturn?.refOrderNumber
            : latestInvoice?.docNumber
        }
        invoices={[
          {
            invoiceId: latestInvoice?.id,
            invoiceNumber: latestInvoice?.docNumber,
          },
        ]}
        summaryFileName={
          downloadType === 'order'
            ? 'latestOrder'
            : downloadType === 'return'
            ? 'latestReturn'
            : latestInvoice?.id
        }
        variant={downloadType}
        selectedId={
          downloadType === 'order'
            ? latestOrder?.id?.toString()
            : downloadType === 'return'
            ? latestReturn?.id?.toString()
            : latestInvoice?.id
        }
      />
      <Toast />
    </React.Fragment>
  );
};
