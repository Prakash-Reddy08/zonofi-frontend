import {
  ListInputItemOptions,
  OrderData,
  OrderInvoice,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useListOrdersMutation,
  useOrdersFiltersMutation,
  getSelectedFilterIds,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { FileTypeEnum, getImportSource, usePagination } from '../helpers';
import { RefreshControl, Animated as RNAnimated } from 'react-native';
import { colors, globalStyles } from '../styles';
import { LatestOrderCard } from './latest-order-card';
import _ from 'lodash';
import { EmptyStateView, ListShimmerLoader, Toast } from '../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { InvoiceDownloadModal } from '../order-stack';
import { SVGS } from '../assets';
import { FlashList } from '@shopify/flash-list/src';
import { Strings, ZONOAPPROUTES } from '../constants';
import { useRoute } from '@react-navigation/native';

interface OrdersViewProps {
  navigate: (
    orderId: number,
    poFileId?: string,
    importSource?: string,
    customerId?: string
  ) => void;
  dateRange: any;
  paddingTop?: number;
  setDatesChanged?: (val: boolean) => void;
  datesChanged?: boolean;
  headerTransparentOnScroll?: RNAnimated.Value;
  parentScreenType?: string;
}
const AnimatedFlashList = RNAnimated.createAnimatedComponent(FlashList);
export const OrdersView: React.FC<OrdersViewProps> = ({
  navigate,
  dateRange,
  datesChanged,
  setDatesChanged,
  paddingTop = 0,
  headerTransparentOnScroll,
  parentScreenType,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const [fetchOrderFilters] = useOrdersFiltersMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const appliedFilters = useAppSelector(getAppliedFilters);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const sortField = appliedFilters?.sortField;
  const pageSize = 20;

  const [ordersData, setOrdersData] = useState<OrderData[]>();
  const [selectedOrder, setSelectedOrder] = React.useState<{
    id: string;
    invoices: OrderInvoice[];
    refNumber: string;
  }>();

  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

  const routes = useRoute();

  const customerId = React.useMemo(
    () =>
      routes.name === ZONOAPPROUTES.DAYBOOK_SCREEN
        ? ''
        : selectedPrincipal.inviteId || workspaceId,
    [routes, selectedPrincipal, workspaceId]
  );

  const sellerWorkspaceId = React.useMemo(
    () =>
      routes.name === ZONOAPPROUTES.DAYBOOK_SCREEN
        ? workspaceId
        : selectedPrincipal.principalWorkspaceId || workspaceId,
    [routes, selectedPrincipal, workspaceId]
  );

  const customerWorkspaceId = React.useMemo(
    () =>
      routes.name === ZONOAPPROUTES.DAYBOOK_SCREEN
        ? ''
        : selectedPrincipal.workspaceId,
    [routes, selectedPrincipal]
  );

  useEffect(() => {
    if (!config.loading && !config.paginatedLoading && ordersResponse?.data) {
      if (pageNo === 1) {
        setOrdersData(ordersResponse?.data?.order);
      } else {
        setOrdersData((prevData) => [
          ...prevData,
          ...(ordersResponse?.data?.order || []),
        ]);
      }
    }
  }, [ordersResponse, config]);

  useEffect(() => {
    paginate(ordersResponse, ordersResponse?.data?.order, () => {});
  }, [ordersResponse]);

  const handleEndReached = () => {
    if (!_.isEmpty(ordersResponse?.data?.order)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo();
    }
  }, [appliedFilters, datesChanged]);

  const headDivisionIds = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.headDivision
  );
  const cfaIds = getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa);
  const status = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.orderStatus
  );

  React.useEffect(() => {
    fetchOrderFilters({
      workspaceId: sellerWorkspaceId,
      customerId: customerId,
      includeCFA: true,
      includeDivision: true,
      includeProductInfo: true,
      startDate: moment(dateRange?.startDate?.toString()).format().toString(),
      endDate: moment(dateRange?.endDate?.toString()).format().toString(),
    });
  }, []);

  React.useEffect(() => {
    fetchOrders({
      params: {
        customerWorkspaceId: customerWorkspaceId,
        workspaceId: sellerWorkspaceId,
      },
      body: {
        workspaceId: sellerWorkspaceId,
        customerId: customerId,
        pageNo: pageNo,
        pageSize: pageSize,
        skip: pageNo,
        sortBy: sortField.field,
        sortDirection: sortField.direction,
        includeSummary: true,
        includeInvoice: true,
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
        includeStatus: true,
        startDate: moment(dateRange?.startDate?.toString())
          .startOf('day')
          .format()
          .toString(),
        endDate: dateRange?.endDate
          ? moment(dateRange?.endDate?.toString())
              .startOf('day')
              .format()
              .toString()
          : moment(dateRange?.startDate?.toString())
              .add(1, 'days')
              .startOf('day')
              .format()
              .toString(),
        filterModel: { cfaIds, headDivisionIds, status },
      },
    });
    setDatesChanged?.(false);
  }, [appliedFilters, pageNo, dateRange.startDate, dateRange.endDate]);

  const onOrderDownload = (item: OrderData) => {
    setSelectedOrder({
      id: item?.id?.toString(),
      refNumber: item?.orderMetaData?.refOrderNumber,
      invoices: item?.invoiceSummary?.invoices,
    });
    showInvoiceDownloadModal();
  };

  const renderItem = React.useCallback(({ item }: { item: OrderData }) => {
    const importSource = getImportSource(
      item?.poFile?.importSource,
      FileTypeEnum.ORDER
    );

    const getIcons = (status: string) => {
      if (!_.isNil(SVGS[status])) {
        const SVG = SVGS[status];
        return <SVG />;
      } else {
        return <SVGS.Created />;
      }
    };
    return (
      <LatestOrderCard
        orderItem={item}
        onPress={navigate}
        isLatest={false}
        onDownloadPress={() => onOrderDownload(item)}
        containerStyles={[globalStyles.pV12, globalStyles.mV4]}
        isShowCustomerName={parentScreenType === ZONOAPPROUTES.DAYBOOK_SCREEN}
      />
    );
    // return UltimateConfig.APP === AppName.SALES_REP ? (
    //   <Pressable
    //     onPress={() => {}}
    //     style={[
    //       globalStyles.mV8,
    //       globalStyles.borderRd8,

    //       globalStyles.mV4,
    //       {
    //         backgroundColor: colors['lightTheme'].secondary,
    //       },

    //       globalStyles.shadowGrey90Effect,
    //       globalStyles.borderSolid,
    //       { borderColor: colors['lightTheme'].gainsboro },
    //     ]}
    //   >
    //     <View style={[globalStyles.pV12, globalStyles.pH12, globalStyles.pV16]}>
    //       <View style={[globalStyles.flexRowAlCenter]}>
    //         {getIcons(item?.status)}
    //         <Text> {getOrderStatus(item?.status)}</Text>
    //       </View>
    //       <View style={[globalStyles.flexRowAlCenterJcSpaceAr]}>
    //         <Text
    //           style={[
    //             globalStyles.HelveticaNeueMedium12,
    //             { color: colors['lightTheme'].mediumGrey },
    //           ]}
    //         >
    //           {`Order ID: ${item.id}`}
    //         </Text>
    //         <Icon
    //           name="dot-single"
    //           type="entypo"
    //           size={10}
    //           color={colors['lightTheme'].mediumGrey}
    //         />
    //         <Text
    //           style={[
    //             globalStyles.HelveticaNeueMedium12,
    //             { color: colors['lightTheme'].mediumGrey },
    //           ]}
    //         >
    //           {`Ordered on: ${moment(item?.documentDate).format('D MMMM')}`}
    //         </Text>
    //         <Icon
    //           name="dot-single"
    //           type="entypo"
    //           size={10}
    //           color={colors['lightTheme'].mediumGrey}
    //         />
    //         <Text
    //           style={[
    //             globalStyles.HelveticaNeueMedium12,
    //             { color: colors['lightTheme'].mediumGrey },
    //           ]}
    //         >
    //           {importSource.text}
    //         </Text>
    //       </View>
    //       <Divider style={[globalStyles.divider, globalStyles.mV16]} />
    //       <View
    //         style={[{ flexDirection: 'row', justifyContent: 'space-between' }]}
    //       >
    //         <HeaderWithSub
    //           header={Strings.PO_NUMBER}
    //           sub={
    //             !_.isEmpty(item?.poFile)
    //               ? item?.poFile.poNumber
    //                 ? item?.poFile.poNumber
    //                 : '-'
    //               : '-'
    //           }
    //         />
    //         <HeaderWithSub
    //           header={Strings.ORDER_AMOUNT}
    //           sub={getFormattedAmount(parseFloat(item?.totalWithTax))}
    //           isAmount={true}
    //         />

    //         <HeaderWithSub
    //           header={Strings.SKU_COUNT}
    //           sub={item?.skucount?.toString()}
    //           // alignContents="center"
    //         />
    //       </View>
    //     </View>
    //     <Divider
    //       style={[
    //         { height: 3, backgroundColor: colors['lightTheme'].brandiesBlue },
    //         // globalStyles.mT8,
    //         globalStyles.borderRd8,
    //       ]}
    //     />
    //   </Pressable>
    // ) : (
    //   <LatestOrderCard
    //     orderItem={item}
    //     onPress={navigate}
    //     isLatest={false}
    //     onDownloadPress={() => onOrderDownload(item)}
    //     containerStyles={[globalStyles.pV12, globalStyles.mV4]}
    //   />
    // );
  }, []);

  return pageNo === 1 && config?.loading ? (
    <ListShimmerLoader paddingTop={paddingTop} />
  ) : (
    <React.Fragment>
      {headerTransparentOnScroll ? (
        <AnimatedFlashList
          data={ordersData}
          estimatedItemSize={200}
          contentContainerStyle={{
            paddingHorizontal: 12,
            paddingBottom: globalStyles.pB20.paddingBottom,
            paddingTop: paddingTop,
            backgroundColor: colors['lightTheme'].background,
          }}
          onScroll={RNAnimated.event(
            [
              {
                nativeEvent: {
                  contentOffset: {
                    y: headerTransparentOnScroll,
                  },
                },
              },
            ],
            {
              useNativeDriver: true,
            }
          )}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.2}
          ListEmptyComponent={() =>
            !(ordersResponse?.isUninitialized || ordersResponse?.isLoading) &&
            _.isEmpty(ordersResponse?.data?.order) && (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={Strings.NO_ORDERS_FOUND}
              />
            )
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      ) : (
        <FlashList
          data={ordersData}
          estimatedItemSize={200}
          contentContainerStyle={{
            paddingHorizontal: 12,
            paddingTop: paddingTop,
            paddingBottom: globalStyles.pB20.paddingBottom,
            backgroundColor: colors['lightTheme'].background,
          }}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.2}
          ListEmptyComponent={() =>
            !(ordersResponse?.isUninitialized || ordersResponse?.isLoading) &&
            _.isEmpty(ordersResponse?.data?.order) && (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={Strings.NO_ORDERS_FOUND}
              />
            )
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        invoices={selectedOrder?.invoices}
        orderNo={selectedOrder?.refNumber}
        variant={'order'}
        selectedId={selectedOrder?.id}
        summaryFileName={selectedOrder?.refNumber}
      />
      <Toast />
    </React.Fragment>
  );
};
