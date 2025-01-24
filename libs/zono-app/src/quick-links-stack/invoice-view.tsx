import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { DateRangeInString } from '../types';
import { usePagination } from '../helpers';
import {
  Invoice,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useLazyGetInvoiceListQuery,
  dispatch,
  clearAppliedFilter,
  getMobileAppliedFilterByScreen,
  MobileSiftScreen,
  ListFilterKeys,
  getMobileSearchByScreen,
  MobileSearchValue,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { colors, globalStyles } from '../styles';
import { ActivityIndicator, RefreshControl } from 'react-native';
import { InvoiceInfoCard } from './invoice-info-card';
import { ChipFilter, EmptyStateView, ListShimmerLoader } from '../common';
import { SVGS } from '../assets';
import { FlashList } from '@shopify/flash-list/src';
import { useFocusEffect } from '@react-navigation/native';
import { DEFAULT_DATE_RANGE_MAP, ZONOAPPROUTES } from '../constants';
import { useNavigation } from '@react-navigation/native';
import { getSelectedMobileFilterIds } from '../smart-filter';

interface InvoiceViewProps {
  dateRange: DateRangeInString;
  paddingTop?: number;
  screen?: string;
}

export const InvoiceView: React.FC<InvoiceViewProps> = ({
  paddingTop = 4,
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
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.INVOICES)
  );
  
  const dateRange = React.useMemo(
    () =>
      appliedFilters?.dateRange ||
      DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.INVOICES],
    [appliedFilters?.dateRange]
  );

  const mobileSearch = useAppSelector(
    getMobileSearchByScreen(MobileSiftScreen.INVOICES)
  );

  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);
  const sortField = appliedFilters?.sortFilter || {
    field: 'createdDate',
    direction: 'DESC',
  };

  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);

  const dispatchFilter = useMemo(() => {
    if (!appliedFilters) return true;
    return Object.values(appliedFilters).some((x) => !isEmpty(x));
  }, [appliedFilters]);

  const fetchInvoiceList = React.useCallback(
    (searchKey?: string) => {
      const inviteIdFilter = getSelectedMobileFilterIds(
        appliedFilters,
        ListFilterKeys.Customers
      )?.[0];
      const invoiceStatusFilterId = getSelectedMobileFilterIds(
        appliedFilters,
        ListFilterKeys.InvoiceStatus
      )?.[0];
      fetchInvoice({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        invoiceStatus: invoiceStatusFilterId || '',
        inviteId: inviteIdFilter || selectedPrincipal?.inviteId || '',
        endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
        startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
        pageNo: pageNo,
        pageSize: 20,
        sortBy: sortField?.field,
        sortDirection: sortField?.direction,
        ...(searchKey ? { searchKey } : {}),
        dispatchFilter: dispatchFilter,
      });
    },
    [dateRange, pageNo, appliedFilters]
  );

  const handleFetchInvoiceList = React.useCallback(
    (mobileSearch?: MobileSearchValue) => {
      if (mobileSearch?.active && mobileSearch?.searchKey?.length > 2) {
        fetchInvoiceList(mobileSearch?.searchKey);
      } else {
        fetchInvoiceList();
      }
    },
    [fetchInvoiceList]
  );

  const handleInvoicePage = () => {
    if (pageNo === 1) {
      handleFetchInvoiceList(mobileSearch);
    } else {
      resetPageNo();
    }
  };

  useEffect(() => {
    handleFetchInvoiceList(mobileSearch);
  }, [handleFetchInvoiceList]);

  useEffect(() => {
    resetPageNo();
  }, [dateRange, appliedFilters]);

  useEffect(() => {
    if (refreshing) {
      handleInvoicePage();
    }
  }, [refreshing, pageNo, handleFetchInvoiceList]);

  useEffect(() => {
    // case 1: active but search is empty (may be previously search was there)
    if (mobileSearch?.active && !mobileSearch?.searchKey?.length) {
      handleInvoicePage();
      // case 2: not active and search is also non empty (cancelling without clearing)
    } else if (!mobileSearch?.active && mobileSearch?.searchKey?.length) {
      handleInvoicePage();
      // case 3: active and search length > 2 (actively searching)
    } else if (mobileSearch?.active && mobileSearch?.searchKey?.length > 2) {
      handleInvoicePage();
    }
  }, [mobileSearch]);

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
  }, [fetchInvoiceResponse, config]);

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
        <ChipFilter
          screen={MobileSiftScreen.INVOICES}
          filterKey={ListFilterKeys.InvoiceStatus}
        />
      )}
      {pageNo === 1 && config?.loading ? (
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
