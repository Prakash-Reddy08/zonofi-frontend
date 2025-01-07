import React, { useCallback, useEffect, useState } from 'react';
import { ChipItem, DateRangeInString } from '../types';
import { usePagination } from '../helpers';
import {
  Invoice,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  ListInputItemOptions,
  getSelectedFilterIds,
  useLazyGetInvoiceListQuery,
  updateSelectedInvoiceStatus,
  dispatch,
  getSelectedInvoiceStatus,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { colors, globalStyles } from '../styles';
import { ActivityIndicator, RefreshControl } from 'react-native';
import { InvoiceInfoCard } from './invoice-info-card';
import { ChipsFilterView, EmptyStateView, ListShimmerLoader } from '../common';
import { SVGS } from '../assets';
import { FlashList } from '@shopify/flash-list/src';
import { useFocusEffect } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../constants';
import { useNavigation } from '@react-navigation/native';

const invoiceStatusTypes = [
  { id: '', value: 'All' },
  { id: 'PD', value: 'Paid' },
  {
    id: 'P',
    value: 'Pending',
  },
  {
    id: 'PP',
    value: 'Partially paid',
  },
  {
    id: 'C',
    value: 'Cancelled',
  },
  {
    id: 'OD',
    value: 'Over Due',
  },
  {
    id: 'UD',
    value: 'Un Paid',
  },
];

interface InvoiceViewProps {
  dateRange: DateRangeInString;
  paddingTop?: number;
  screen?: string;
}

export const InvoiceView: React.FC<InvoiceViewProps> = ({
  paddingTop = 4,
  dateRange,
  screen = '',
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const navigation = useNavigation();
  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [loading, setLoading] = useState(false);
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);
  const sortField = appliedFilters?.sortField;

  const selectedInvoiceStatus = useAppSelector(getSelectedInvoiceStatus);
  const [selectedStatusIds, setSelectedStatusIds] = React.useState([
    selectedInvoiceStatus.id,
  ]);

  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);
  const onChipItemPress = (item: ChipItem) => {
    resetPageNo();
    dispatch(updateSelectedInvoiceStatus({ id: item.id, value: item.value }));
  };

  const fetchInvoiceList = React.useCallback(() => {
    setLoading(true);
    const inviteIdFilter = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.cfaPrincipalCustomers
    );
    const invoiceStatusFilterId = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.invoiceStatus
    )?.[0];
    const invoiceStatusFilter =
      selectedInvoiceStatus.id || invoiceStatusFilterId;
    fetchInvoice({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      invoiceStatus: invoiceStatusFilter ? invoiceStatusFilter : '',
      inviteId: inviteIdFilter?.[0] || selectedPrincipal?.inviteId || '',
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      pageNo: pageNo,
      pageSize: 20,
      sortBy: sortField?.field ? sortField?.field : 'createdDate',
      sortDirection:
        sortField.direction && sortField?.field ? sortField?.direction : 'DESC',
      dispatchFilter: isEmpty(invoiceStatusFilter) && isEmpty(inviteIdFilter),
    }).then(() => {
      setLoading(false);
    });
  }, [dateRange, appliedFilters, pageNo, selectedInvoiceStatus]);

  useEffect(() => {
    fetchInvoiceList();
  }, [fetchInvoiceList]);

  useEffect(() => {
    resetPageNo();
  }, [dateRange, appliedFilters]);

  useEffect(() => {
    if (refreshing) {
      if (pageNo === 1) fetchInvoiceList();
      else resetPageNo();
    }
  }, [refreshing, pageNo, fetchInvoiceList]);

  useEffect(() => {
    paginate(
      fetchInvoiceResponse,
      fetchInvoiceResponse?.data?.invoices,
      () => {}
    );
  }, [fetchInvoiceResponse]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !fetchInvoiceResponse.isFetching &&
      fetchInvoiceResponse?.data?.invoices
    ) {
      const currentPageNo = fetchInvoiceResponse?.originalArgs?.pageNo;

      setInvoiceList((prevData) => {
        if (currentPageNo === 1) {
          return fetchInvoiceResponse?.data?.invoices ?? [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [
              ...prevData,
              ...(fetchInvoiceResponse?.data?.invoices ?? []),
            ];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [fetchInvoiceResponse, appliedFilters, config]);

  useEffect(() => {
    setSelectedStatusIds([selectedInvoiceStatus.id]);
  }, [selectedInvoiceStatus]);

  const handleEndReached = () => {
    if (!isEmpty(fetchInvoiceResponse?.data?.invoices)) {
      nextPage();
    }
  };

  const onInfoCardPress = (item: Invoice) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.INVOICE_DETAILS_SCREEN,
      params: {
        id: item?.id,
      },
    });
  };

  const renderItem = React.useCallback(({ item, index }) => {
    return (
      <InvoiceInfoCard
        key={index}
        item={item}
        screen={screen}
        onInfoCardPress={
          screen === 'payment' ? () => {} : () => onInfoCardPress(item)
        }
      />
    );
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  return (
    <>
      {screen !== 'Daybook' && (
        <ChipsFilterView
          selectedIds={selectedStatusIds}
          onPress={(item) => onChipItemPress(item)}
          chipsList={invoiceStatusTypes}
        />
      )}
      {pageNo === 1 && loading ? (
        <ListShimmerLoader paddingTop={paddingTop} />
      ) : (
        <FlashList
          data={invoiceList}
          estimatedItemSize={90}
          renderItem={renderItem}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.2}
          ListFooterComponent={
            config.paginatedLoading ? (
              <ActivityIndicator
                size={'large'}
                color={colors['lightTheme'].black}
              />
            ) : null
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: paddingTop,
            ...globalStyles.pH12,
            paddingBottom: screen === 'payment' ? 200 : 20,
          }}
          ListEmptyComponent={() => (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText="No Invoices Found"
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </>
  );
};
