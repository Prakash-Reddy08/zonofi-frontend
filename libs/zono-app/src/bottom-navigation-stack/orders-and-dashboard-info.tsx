import { Dimensions, View } from 'react-native';
import { SectionSlider } from './section-slider';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import React, { useEffect, useRef, useState } from 'react';
import { LatestInvoiceCard } from './latest-invoice-card';
import { LatestReturnCard } from './latest-return-card';
import { ScrollCarousel, Toast } from '../common';
import { ACTUAL_WIDTH, SortDirection } from '../constants';
import { LatestOrderCard } from './latest-order-card';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetReturnsMutation,
  useLazyGetInvoiceListQuery,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { SalesBarChart } from './sales-bar-chart';
import { ProductsPieChart } from './products-pie-chart';
import { globalStyles } from '../styles';
import { ScrollCarouselRef } from '../types';
import { InvoiceDownloadModal } from '../order-stack';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const SAFE_MARGINS = 20;
const WIDTH = Dimensions.get('screen').width - SAFE_MARGINS;
const BUTTON_WIDTH = WIDTH / 2;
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
  const [fetchLatestOrder, fetchLatestOrderResponse] = useListOrdersMutation();
  const [fetchLatestReturn, fetchLatestReturnResponse] =
    useGetReturnsMutation();
  const [fetchInvoice, invoiceResponse] = useLazyGetInvoiceListQuery();

  const [downloadType, setDownloadType] = useState<'order' | 'return'>();
  const downloadRef = useRef<BottomSheetModal>(null);

  const x = useSharedValue(0);
  const sliderRef = React.useRef<ScrollCarouselRef>(null);
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollToIndex(index);
  };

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

  return (
    <React.Fragment>
      <View style={{ marginHorizontal: 10 }}>
        {/* <SectionSlider
          sideEffects={onNextClick}
          sharedValue={x}
          firstSectionText="Track Orders"
          secondSectionText="Dashboards"
          safeMargins={20}
        /> */}

        <ScrollCarousel
          ref={sliderRef}
          onScroll={(index) => {
            if (index === 0) {
              x.value = withSpring(0);
            } else {
              x.value = withSpring(BUTTON_WIDTH);
            }
          }}
        >
          <View style={{ width: ACTUAL_WIDTH - 20, ...globalStyles.pB100 }}>
            <LatestOrderCard
              orderItem={
                fetchLatestOrderResponse?.data?.order &&
                fetchLatestOrderResponse?.data?.order[0]
              }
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
              item={
                fetchLatestReturnResponse?.data?.returnOrders &&
                fetchLatestReturnResponse?.data?.returnOrders[0]
              }
              onLatestPress={navigateToReturns}
              isLoading={fetchLatestReturnResponse?.isLoading}
              onPress={navigateToReturnDetails}
              onDownloadPress={() => {
                setDownloadType('return');
                downloadRef?.current?.present();
              }}
            />
            <LatestInvoiceCard
              invoiceItem={invoiceResponse?.data?.invoices[0]}
              isLoading={invoiceResponse?.isFetching}
              onLatestPress={navigateToInvoices}
            />
          </View>

          {/* <View
            style={{
              width: ACTUAL_WIDTH - 20,
            }}
          >
            <ProductsPieChart />
            <SalesBarChart />
          </View> */}
        </ScrollCarousel>
      </View>
      <InvoiceDownloadModal
        ref={downloadRef}
        orderNo={
          downloadType === 'order'
            ? fetchLatestOrderResponse?.data?.refOrderNumber
            : fetchLatestReturnResponse?.data?.returnOrders[0]?.refOrderNumber
        }
        invoices={[]}
        summaryFileName={
          downloadType === 'order' ? 'latestOrder' : 'latestReturn'
        }
        variant={downloadType}
        selectedId={
          downloadType === 'order'
            ? fetchLatestOrderResponse?.data?.id?.toString()
            : fetchLatestReturnResponse?.data?.returnOrders[0]?.id?.toString()
        }
      />
      <Toast />
    </React.Fragment>
  );
};
