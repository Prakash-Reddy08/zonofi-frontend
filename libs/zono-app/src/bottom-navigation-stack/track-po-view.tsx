import { useFocusEffect } from '@react-navigation/native';
import {
  ListInputItemOptions,
  OrderInvoice,
  PoFile,
  RecentSearchTypes,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyDownloadPODetailsQuery,
  useListPoOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useCallback, useEffect } from 'react';
import { downloadCSVFile, getSelectedFilterIds } from '../helpers';
import { ActivityIndicator, FlatList } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortField, ZONOAPPROUTES } from '../constants';
import _ from 'lodash';
import { TrackPOCard } from './track-po-card';
import { SearchView } from '../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { InvoiceDownloadModal } from '../order-stack';

interface TrackPOViewProps {
  sortField: SortField;
  searchView?: boolean;
  navigate: (id: string) => void;
}

export const TrackPOView: React.FC<TrackPOViewProps> = ({
  sortField,
  searchView,
  navigate,
}) => {
  const [fetchPo, poResponse] = useListPoOrdersMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [downloadPoSummary, downloadPoSummaryResponse] =
    useLazyDownloadPODetailsQuery();

  const [pageNo, setPageNo] = React.useState(1);
  const searchTerm = useAppSelector(getSearchKey);
  const pageSize = 20;
  const dateSelectionRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
  const [selectedOrder, setSelectedOrder] = React.useState<{
    id: string;
    invoices: OrderInvoice[];
    refNumber: string;
  }>();

  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

  const hideInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.close();
  }, []);

  const handleEndReached = () => {
    if (
      !_.isEmpty(poResponse?.data) &&
      searchTerm === '' &&
      Object.keys(appliedFilters)?.length === 0
    ) {
      setPageNo(pageNo + 1);
    }
  };

  const onPoDownload = (item: PoFile) => {
    setSelectedOrder({
      id: item?.id,
      refNumber: item?.number,
      invoices: item?.invoice?.invoices,
    });
    showInvoiceDownloadModal();
  };

  const downloadSummary = () => {
    downloadPoSummary({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      poFileId: selectedOrder?.id,
    });
  };

  useEffect(() => {
    if (
      downloadPoSummaryResponse?.isSuccess &&
      downloadPoSummaryResponse?.data
    ) {
      downloadCSVFile(selectedOrder?.id, downloadPoSummaryResponse?.data);
    }
  }, [downloadPoSummaryResponse]);

  useFocusEffect(
    useCallback(() => {
      fetchPo({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          pageNo: pageNo,
          pageSize: pageSize,
          sortDirection: sortField.direction,
          sortBy: sortField.field,
          includeSummary: true,
          searchKey: searchTerm,
          startDate: moment(dateSelectionRange?.startDate?.toString()).format(
            'YYYY-MM-DD'
          ),
          endDate: moment(dateSelectionRange?.endDate?.toString()).format(
            'YYYY-MM-DD'
          ),
          orderStates: getSelectedFilterIds(
            appliedFilters,
            ListInputItemOptions.orderStatus
          ),
          filterParams: [
            ...getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa),
            ...getSelectedFilterIds(
              appliedFilters,
              ListInputItemOptions.divisions
            ),
          ],
        },
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
      });
    }, [appliedFilters, selectedPrincipal, pageNo, searchTerm, sortField])
  );

  if (searchView) {
    return (
      <SearchView<PoFile>
        recentSearchType={RecentSearchTypes.ORDERS}
        searchedResponseItems={poResponse?.data?.files}
        isLoading={poResponse?.isLoading}
        searchListElement={(item: PoFile) => (
          <TrackPOCard
            onPress={navigate}
            item={item}
            onDownloadPress={() => onPoDownload(item)}
          />
        )}
      />
    );
  }

  return pageNo === 1 && poResponse?.isLoading ? (
    <ActivityIndicator
      color={colors['lightTheme'].grey75Opacity}
      size={'large'}
      style={[globalStyles.height100]}
    />
  ) : (
    <React.Fragment>
      <FlatList
        data={poResponse?.data?.files}
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TrackPOCard
            onPress={navigate}
            item={item}
            onDownloadPress={() => onPoDownload(item)}
          />
        )}
        onEndReached={() => handleEndReached()}
        onEndReachedThreshold={0.0001}
      />
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        onClose={hideInvoiceDownloadModal}
        invoices={selectedOrder?.invoices}
        orderNo={`PO ${selectedOrder?.refNumber}`}
        downloadOrderSummary={downloadSummary}
        orderSummaryLoading={downloadPoSummaryResponse?.isLoading}
        summaryFileName={selectedOrder?.id}
      />
    </React.Fragment>
  );
};
