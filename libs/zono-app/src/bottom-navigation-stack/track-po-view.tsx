import {
  ListInputItemOptions,
  OrderInvoice,
  PoFile,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  useAppSelector,
  useListPoOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { getSelectedFilterIds, usePagination } from '../helpers';
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { colors, globalStyles } from '../styles';
import _ from 'lodash';
import { TrackPOCard } from './track-po-card';
import { EmptyStateView, Toast } from '../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { InvoiceDownloadModal } from '../order-stack';
import { SVGS } from '../assets';
import { Strings, ZONOAPPROUTES } from '../constants';

interface TrackPOViewProps {
  navigate: (id: string) => void;
}

export const TrackPOView: React.FC<TrackPOViewProps> = ({ navigate }) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchPo, poResponse] = useListPoOrdersMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const sortField = appliedFilters?.sortField;

  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.ORDERS_SCREEN];

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const pageSize = 20;
  const dateSelectionRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const [poData, setPoData] = useState<PoFile[]>([]);
  const [selectedOrder, setSelectedOrder] = React.useState<{
    id: string;
    invoices: OrderInvoice[];
    refNumber: string;
  }>();

  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

  useEffect(() => {
    if (!config.loading && !config.paginatedLoading && poResponse?.data) {
      if (pageNo === 1) {
        setPoData(poResponse?.data?.files);
      } else {
        setPoData((prevData) => [
          ...prevData,
          ...(poResponse?.data?.files || []),
        ]);
      }
    }
  }, [poResponse, config]);

  useEffect(() => {
    paginate(poResponse, poResponse?.data?.files, () => {});
  }, [poResponse]);

  const handleEndReached = () => {
    if (!_.isEmpty(poResponse?.data?.files)) {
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
  }, [appliedFilters]);

  const onPoDownload = (item: PoFile) => {
    setSelectedOrder({
      id: item?.id,
      refNumber: item?.number,
      invoices: item?.invoice?.invoices,
    });
    showInvoiceDownloadModal();
  };

  useEffect(() => {
    if (currentTabIndex === 1) {
      const filter = [
        ...getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa),
        ...getSelectedFilterIds(appliedFilters, ListInputItemOptions.divisions),
      ];
      fetchPo({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          pageNo: pageNo,
          pageSize: pageSize,
          sortDirection: sortField.direction,
          sortBy: sortField.field,
          includeSummary: true,
          startDate: moment(dateSelectionRange?.startDate?.toString()).format(
            'YYYY-MM-DD'
          ),
          endDate: moment(dateSelectionRange?.endDate?.toString()).format(
            'YYYY-MM-DD'
          ),
          orderState: getSelectedFilterIds(
            appliedFilters,
            ListInputItemOptions.orderStatus
          ),
          filterParams: filter,
        },
        dispatchFilters: filter.length === 0,
      });
    }
  }, [appliedFilters, selectedPrincipal, pageNo, currentTabIndex]);

  return pageNo === 1 && poResponse?.isLoading ? (
    <ActivityIndicator
      color={colors['lightTheme'].grey75Opacity}
      size={'large'}
      style={[globalStyles.height100]}
    />
  ) : (
    <React.Fragment>
      <FlatList
        data={poData}
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TrackPOCard
            onPress={navigate}
            item={item}
            onDownloadPress={() => onPoDownload(item)}
            isLoading={poResponse?.isLoading}
          />
        )}
        onEndReached={() => handleEndReached()}
        onEndReachedThreshold={0.0001}
        ListEmptyComponent={() =>
          !(poResponse?.isUninitialized || poResponse?.isLoading) &&
          _.isEmpty(poResponse?.data?.files) && (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={Strings.NO_POS_FOUND}
            />
          )
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        invoices={selectedOrder?.invoices}
        orderNo={`PO ${selectedOrder?.refNumber}`}
        selectedId={selectedOrder?.id}
        variant="po"
        summaryFileName={selectedOrder?.id}
      />
      <Toast />
    </React.Fragment>
  );
};
