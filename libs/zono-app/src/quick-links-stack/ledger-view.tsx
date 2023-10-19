import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, RefreshControl, View } from 'react-native';
import { globalStyles } from '../styles';
import { LedgerInfoCard } from './ledger-info-card';
import { EmptyStateView, SearchView } from '../common';
import { SVGS } from '../assets';
import {
  ListInputItemOptions,
  PartyAccountBook,
  RecentSearchTypes,
  SortDirection,
  dispatch,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  getSortField,
  store,
  updateSortField,
  useAppSelector,
  useGetCustomerLedgerMutation,
} from '@zonofi/seller-rtk-store';
import { getSelectedFilterIds, usePagination } from '../helpers';
import moment from 'moment';
import _ from 'lodash';
import { FlashList } from '@shopify/flash-list';

interface LedgerViewProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export const LedgerView: React.FC<LedgerViewProps> = ({ dateRange }) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetch, response] = useGetCustomerLedgerMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const appliedFilters = useAppSelector(getAppliedFilters);
  const sortField = useAppSelector(getSortField);
  const initialSortField = useMemo(
    () => ({
      field: 'transactionDate',
      direction: SortDirection.DESCENDING,
    }),
    []
  );

  const [ledgerList, setLedgerList] = useState<PartyAccountBook[]>([]);

  useEffect(() => {
    dispatch(updateSortField(initialSortField));
  }, []);

  useEffect(() => {
    const transactionTypeFilter = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.ledgerTransactionType
    );
    fetch({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      inviteId: selectedPrincipal?.inviteId,
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
      filter: JSON.stringify({
        transactionType: transactionTypeFilter,
      }),
      pageNo: pageNo,
      pageSize: 20,
      sortBy: sortField?.field,
      sortDirection: sortField?.direction,
    });
  }, [sortField, dateRange, appliedFilters, pageNo]);

  useEffect(() => {
    resetPageNo();
  }, [sortField, dateRange, appliedFilters]);

  useEffect(() => {
    paginate(response, response?.data?.partyAccountBook, () => {});
  }, [response]);

  const handleEndReached = () => {
    if (!_.isEmpty(response?.data?.partyAccountBook)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (!config.loading && !config.paginatedLoading && response?.data) {
      if (pageNo === 1) {
        setLedgerList(response?.data?.partyAccountBook);
      } else {
        setLedgerList((prevData) => [
          ...prevData,
          ...(response?.data?.partyAccountBook || []),
        ]);
      }
    }
  }, [response, config]);

  const renderItem = React.useCallback(({ item }) => {
    return <LedgerInfoCard item={item} />;
  }, []);

  return ledgerList?.length === 0 && config.loading ? (
    <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
      <ActivityIndicator size={'large'} />
    </View>
  ) : (
    <FlashList
      data={ledgerList}
      estimatedItemSize={90}
      renderItem={renderItem}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.2}
      ListFooterComponent={
        config.paginatedLoading && <ActivityIndicator size={'large'} />
      }
      showsVerticalScrollIndicator={false}
      contentContainerStyle={globalStyles.pH12}
      ListEmptyComponent={() => (
        <EmptyStateView
          icon={<SVGS.NoProduct />}
          headerText="No Transactions Found"
        />
      )}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};
