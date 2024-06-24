import { View } from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LatestInvoiceCard } from './latest-invoice-card';
import { LatestReturnCard } from './latest-return-card';
import { Toast } from '../common';
import { SortDirection } from '../constants';
import { LatestOrderCard } from './latest-order-card';
import {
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
import { DateRange } from '../types';
import { getCurrentFinancialYearDates } from '../helpers';
import { useFocusEffect } from '@react-navigation/native';

interface OrdersAndDashboardInfoProps {
  navigateToOrders: () => void;
  navigateToOrderDetails: (
    orderId: number,
    poFileId?: string,
    importSource?: string,
    customerId?: string
  ) => void;
  navigateToReturns: () => void;
  navigateToReturnDetails: (id: number) => void;
  navigateToInvoices: () => void;
}

const DATE_FORMAT = 'YYYY-MM-DD';

export const OrdersAndDashboardInfo: React.FC<OrdersAndDashboardInfoProps> = ({
  navigateToInvoices,
  navigateToOrders,
  navigateToReturns,
  navigateToOrderDetails,
  navigateToReturnDetails,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const latestReturn = useAppSelector(getLatestReturn);

  const [fetchLatestOrder, fetchLatestOrderResponse] = useListOrdersMutation();
  const [fetchLatestReturn, fetchLatestReturnResponse] =
    useGetReturnsMutation();
  const [fetchInvoice, invoiceResponse] = useGetInvoicesMutation();

  const [downloadType, setDownloadType] = useState<
    'order' | 'return' | 'invoice'
  >();
  const downloadRef = useRef<BottomSheetModal>(null);

  const fiscalYear = getCurrentFinancialYearDates(DATE_FORMAT);

  const dateRange: DateRange = {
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
        ...dateRange,
      };
      // fetchLatestReturn({
      //   body: body,
      //   workSpaceId: selectedPrincipal?.principalWorkspaceId,
      // });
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
      <View style={[globalStyles.mH10, globalStyles.pB14]}>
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
          containerStyles={[
            globalStyles.borderRd16,
            { borderWidth: 0, borderColor: 'transparent' },
          ]}
        />
        {/* <LatestReturnCard
          isLatest={true}
          onLatestPress={navigateToReturns}
          isLoading={fetchLatestReturnResponse?.isLoading}
          onPress={navigateToReturnDetails}
          onDownloadPress={() => {
            setDownloadType('return');
            downloadRef?.current?.present();
          }}
        /> */}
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
        invoices={
          downloadType === 'invoice'
            ? [
                {
                  invoiceId: latestInvoice?.id,
                  invoiceNumber: latestInvoice?.docNumber,
                },
              ]
            : []
        }
        summaryFileName={
          downloadType === 'order'
            ? `order_${latestOrder?.orderMetaData?.refOrderNumber}`
            : downloadType === 'return'
            ? `return_${latestReturn?.refOrderNumber}`
            : `invoice_${latestInvoice?.id}`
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
