import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';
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
  getSearchKey,
  getSelectedPrincipalAccount,
  getSortField,
  updateSortField,
  useAppSelector,
  useGetCustomerLedgerMutation,
} from '@zonofi/seller-rtk-store';
import { getSelectedFilterIds, usePagination } from '../helpers';
import moment, { Moment } from 'moment';
import _ from 'lodash';

interface LedgerViewProps {
  searchView?: boolean;
}

export const LedgerView: React.FC<LedgerViewProps> = ({
  searchView = false,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetch, response] = useGetCustomerLedgerMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKey = useAppSelector(getSearchKey);
  const sortField = useAppSelector(getSortField);
  const initialSortField = useMemo(
    () => ({
      field: 'transactionDate',
      direction: SortDirection.DESCENDING,
    }),
    []
  );

  const [dateRange, setDateRange] = useState<{
    startDate: Moment;
    endDate: Moment;
  }>({
    startDate: moment().subtract(30, 'days'),
    endDate: moment(),
  });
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
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD'),
      filter:
        searchKey === '' && transactionTypeFilter.length > 0
          ? JSON.stringify({
              transactionType: transactionTypeFilter,
            })
          : '',
      pageNo: pageNo,
      pageSize: 20,
      sortBy: sortField?.field,
      sortDirection: sortField?.direction,
      searchKey: searchKey,
    });
  }, [sortField, dateRange, appliedFilters, searchKey, pageNo]);

  useEffect(() => {
    resetPageNo();
  }, [sortField, dateRange, appliedFilters, searchKey]);

  useEffect(() => {
    paginate(response, response?.data?.partyAccountBook, () => {});
  }, [response]);

  const handleEndReached = () => {
    if (!_.isEmpty(response?.data?.partyAccountBook)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      response?.data &&
      searchKey === ''
    ) {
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

  if (searchView) {
    return (
      <SearchView<PartyAccountBook>
        recentSearchType={RecentSearchTypes.LEDGER}
        searchedResponseItems={response?.data?.partyAccountBook}
        isLoading={response?.isLoading}
        searchListElement={(item: PartyAccountBook) => (
          <LedgerInfoCard item={item} />
        )}
      />
    );
  }

  return ledgerList?.length === 0 && config.loading ? (
    <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
      <ActivityIndicator size={'large'} />
    </View>
  ) : (
    <FlatList
      data={ledgerList}
      renderItem={({ item }) => <LedgerInfoCard item={item} />}
      keyExtractor={(item) => item.id}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.0001}
      ListFooterComponent={
        config.paginatedLoading && <ActivityIndicator size={'large'} />
      }
      showsVerticalScrollIndicator={false}
      style={[globalStyles.mH12]}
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
