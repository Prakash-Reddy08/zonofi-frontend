import { Dimensions, View } from 'react-native';
import { SectionSlider } from './section-slider';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import React, { useEffect } from 'react';
import { LatestInvoiceCard } from './latest-invoice-card';
import { LatestReturnCard } from './latest-return-card';
import { ScrollCarousel } from '../common';
import { ACTUAL_WIDTH, SortDirection } from '../constants';
import { LatestOrderCard } from './latest-order-card';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useDownloadReturnOrderMutation,
  useGetReturnsMutation,
  useLazyDownloadOrderDetailsQuery,
  useLazyGetInvoiceListQuery,
  useLazyGetLatestOrderQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { downloadCSVFile, useGetLoggedInUserType } from '../helpers';
import { SalesBarChart } from './sales-bar-chart';
import { ProductsPieChart } from './products-pie-chart';
import { globalStyles } from '../styles';
import { ScrollCarouselRef } from '../types';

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
  const loggedInUserType = useGetLoggedInUserType();
  const [fetchLatestOrder, fetchLatestOrderResponse] =
    useLazyGetLatestOrderQuery();
  const [fetchLatestReturn, fetchLatestReturnResponse] =
    useGetReturnsMutation();
  const [fetchInvoice, invoiceResponse] = useLazyGetInvoiceListQuery();
  const [downloadReturn, downloadReturnResponse] =
    useDownloadReturnOrderMutation();
  const [downloadOrder, downloadOrderResponse] =
    useLazyDownloadOrderDetailsQuery();

  const cfaView = loggedInUserType === 'cfa';
  const x = useSharedValue(0);
  const sliderRef = React.useRef<ScrollCarouselRef>(null);
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollToIndex(index);
  };

  useEffect(() => {
    fetchLatestOrder({
      sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
      customerId: selectedPrincipal.inviteId,
      workspaceId: '1',
    });

    const dateSelectionRange = {
      startDate: new Date(
        moment()
          .subtract(cfaView ? 30 : 90, 'days')
          .format('YYYY-MM-DD')
      ),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    };

    const body = {
      includeProduct: false,
      includeSummary: true,
      includeImportSources: true,
      includeStatus: true,
      includecfaIds: true,
      pageNo: 1,
      pageSize: 20,
      sortBy: 'date',
      sortDirection: 'DESC',
      customerId: selectedPrincipal.inviteId,
      userType: 'P',
      startDate: moment(dateSelectionRange?.startDate?.toString()).format(
        'YYYY-MM-DD'
      ),
      endDate: moment(dateSelectionRange?.endDate?.toString()).format(
        'YYYY-MM-DD'
      ),
    };
    fetchLatestReturn({
      body: body,
      workSpaceId: selectedPrincipal.principalWorkspaceId,
    });
    fetchInvoice({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      inviteId: selectedPrincipal?.inviteId,
      pageNo: 1,
      pageSize: 1,
      sortBy: 'invoiceDate',
      sortDirection: SortDirection.DESCENDING,
      startDate: `${moment(dateSelectionRange?.startDate?.toString()).format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      endDate: `${moment(dateSelectionRange?.endDate?.toString()).format(
        'YYYY-MM-DD'
      )} 23:59:59`,
    });
  }, [selectedPrincipal]);

  const downloadReturnSummary = () => {
    const returnId =
      fetchLatestReturnResponse?.data?.returnOrders[0].id?.toString();
    if (returnId) {
      downloadReturn({
        principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          includeProduct: true,
          includeInvoice: true,
          downloadContentType: 'csv',
          includeComments: true,
          returnOrderId: returnId,
          sortDirection: SortDirection.DESCENDING,
        },
      });
    }
  };
  useEffect(() => {
    const returnRefNumber =
      fetchLatestReturnResponse?.data?.returnOrders[0].refOrderNumber;
    if (
      returnRefNumber &&
      downloadReturnResponse?.isSuccess &&
      downloadReturnResponse?.data
    ) {
      downloadCSVFile(returnRefNumber, downloadReturnResponse?.data);
    }
  }, [downloadReturnResponse]);

  const downloadOrderSummary = () => {
    const orderId = fetchLatestOrderResponse?.data?.id?.toString();
    downloadOrder({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      orderId: orderId,
      customerId: selectedPrincipal?.inviteId,
    });
  };

  useEffect(() => {
    const orderRefNumber = fetchLatestOrderResponse?.data?.refOrderNumber;
    if (
      orderRefNumber &&
      downloadOrderResponse?.isSuccess &&
      downloadOrderResponse?.data
    ) {
      downloadCSVFile(orderRefNumber, downloadOrderResponse?.data);
    }
  }, [downloadOrderResponse]);

  return (
    <View style={{ marginHorizontal: 10 }}>
      <SectionSlider
        sideEffects={onNextClick}
        sharedValue={x}
        firstSectionText="Track Orders"
        secondSectionText="Dashboards"
        safeMargins={20}
      />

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
            latestOrderItem={fetchLatestOrderResponse?.data}
            isLatest={true}
            isLoading={fetchLatestOrderResponse?.isLoading}
            onLatestPress={navigateToOrders}
            onPress={navigateToOrderDetails}
            onDownloadPress={downloadOrderSummary}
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
            onDownloadPress={downloadReturnSummary}
          />
          <LatestInvoiceCard
            invoiceItem={invoiceResponse?.data?.invoices[0]}
            isLoading={invoiceResponse?.isFetching}
          />
        </View>

        <View
          style={{
            width: ACTUAL_WIDTH - 20,
          }}
        >
          <ProductsPieChart />
          <SalesBarChart />
        </View>
      </ScrollCarousel>
    </View>
  );
};
