import { ShimmerText } from '@zonofi/shared';
import { colors, fontConfig } from '@zonofi/shared';
import {
  getLedgerFilters,
  getLedgerSearchKey,
  getWorkspace,
  LedgerList,
  updateListLength,
  useLazyGetLedgerTransactionsQuery,
} from '@zonofi/seller-rtk-store';
import { getFormattedDate, useAppSelector } from '@zonofi/seller-utilities';
import { LoadingSpinner } from '@zonofi/shared';
import {
  ShimmerTextRefObject,
  Strings,
  usePagination,
} from '@zonofi/zono-money-helpers';
import React, { useState } from 'react';
import { View, Text, StyleSheet, SectionList } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import LedgerListItem from '../ledger-list-item/ledger-list-item';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import _ from 'lodash';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface LedgerListViewProps {
  workspaceId: string;
  partyWorkspaceId: string;
  range: { startDate: Date; endDate: Date };
  page: number;
  setPage: (state: number) => void;
  list: LedgerList[];
  setList: (state: LedgerList[]) => void;
  fetchData: boolean;
  setFetchData: (state: boolean) => void;
}

export const LedgerListView: React.FC<LedgerListViewProps> = ({
  workspaceId,
  partyWorkspaceId,
  range,
  page,
  setPage,
  list,
  setList,
  fetchData,
  setFetchData,
}) => {
  const [fetch, response] = useLazyGetLedgerTransactionsQuery();
  const searchKey = useAppSelector(getLedgerSearchKey);
  const selectedFilter = useAppSelector(getLedgerFilters);
  const [currPage, setCurrPage] = React.useState(1);
  const dispatch = useDispatch();
  const nextPage = () => {
    setPage(page + 1);
  };

  React.useEffect(() => {
    if (fetchData && workspaceId && partyWorkspaceId) {
      fetch({
        workspaceId: workspaceId,
        params: {
          partyWorkspaceId: partyWorkspaceId,
          fromDate: getFormattedDate(range.startDate, 'slashed'),
          toDate: getFormattedDate(range.endDate, 'slashed'),
          paginate: true,
          pageNo: page,
          searchKey: searchKey,
          filter:
            selectedFilter.size > 0
              ? JSON.stringify({
                  voucherType: Array.from(selectedFilter.keys()),
                })
              : '',
        },
      });
    }
  }, [
    workspaceId,
    partyWorkspaceId,
    range,
    page,
    fetchData,
    searchKey,
    selectedFilter,
  ]);

  React.useEffect(() => {
    if (page === currPage && response.isSuccess && response.data) {
      setList([...list, ...response.data]);
      setCurrPage(page);
      dispatch(updateListLength(response?.data?.length));
    }
  }, [response]);

  const onEmptyList = () => {
    return (
      <View style={styles.emptyContainer}>
        {response.isFetching ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <Text style={{ color: colors.white.color }}>
            {Strings.NO_TRANSACTIONS}
          </Text>
        )}
      </View>
    );
  };

  const onListEnd = () => {
    if (!_.isEmpty(response.data)) {
      nextPage();
    } else {
      setFetchData(false);
    }
  };

  return (
    <SectionList
      sections={list}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <LedgerListItem
          transactionType={item.narration}
          docNo={item.docNumber}
          credit={item.creditAmount}
          debit={item.debitAmount}
          isLoading={response.isLoading}
          voucher={item.voucherType}
        />
      )}
      renderSectionHeader={({ section: { title } }) => {
        return <Text style={styles.date}>{title}</Text>;
      }}
      ListEmptyComponent={onEmptyList}
      onEndReached={onListEnd}
      onEndReachedThreshold={0.6}
    />
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: hp(10),
  },
  date: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.white.color,
  },
});

export default LedgerListView;
