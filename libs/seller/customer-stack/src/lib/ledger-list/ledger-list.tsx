import {
  getCustomerInvoiceItemData,
  getCustomerLedgerSearchKey,
  getDateFilters,
  getWorkspaceId,
  PartyAccountBook,
  SelectedDateFilterType,
  useGetCustomerLedgerMutation,
} from '@zonofi/seller-rtk-store';
import React, { useEffect } from 'react';
import { useAppSelector } from '@zonofi/seller-utilities';
import { areNil, Strings } from '@zonofi/shared';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import CustomerLedgerSummaryCard from '../customer-ledger-summary-card/customer-ledger-summary-card';
import MonthlyLedgerSummary from '../monthly-ledger-summary/monthly-ledger-summary';
import { colors } from '@zonofi/seller-design-system';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import LedgerItem from '../ledger-item/ledger-item';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface LedgerListProps {}

export const LedgerList: React.FC<LedgerListProps> = () => {
  const [fetch, response] = useGetCustomerLedgerMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customer = useAppSelector(getCustomerInvoiceItemData);
  const [list, setList] = React.useState<PartyAccountBook[]>([]);
  const [pageNo, setPageNo] = React.useState(1);
  const [fetchData, setFetchData] = React.useState(true);
  const selectedDates =
    useAppSelector(getDateFilters)[
      SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARY
    ];
  const searchKey = useAppSelector(getCustomerLedgerSearchKey);

  useEffect(() => {
    setPageNo(1);
    setList([]);
    setFetchData(true);
  }, [workspaceId, selectedDates, customer, searchKey]);

  React.useEffect(() => {
    if (!areNil([workspaceId, customer?.inviteId]) && fetchData) {
      if (searchKey?.length > 2) {
        fetch({
          sellerWorkspaceId: workspaceId,
          inviteId: customer?.inviteId,
          startDate: selectedDates.startDate,
          endDate: selectedDates.endDate,
          searchKey: searchKey,
        });
        setFetchData(false);
      } else {
        fetch({
          sellerWorkspaceId: workspaceId,
          inviteId: customer?.inviteId,
          startDate: selectedDates.startDate,
          endDate: selectedDates.endDate,
          pageNo: pageNo,
        });
      }
    }
  }, [pageNo, searchKey, selectedDates]);

  React.useEffect(() => {
    if (response.isSuccess && response.data) {
      setList([...list, ...response?.data?.partyAccountBook]);
    }
  }, [response]);

  const onListEnd = () => {
    if (!_.isEmpty(response?.data?.partyAccountBook)) {
      setPageNo(pageNo + 1);
    } else {
      setFetchData(false);
    }
  };

  const onEmptyList = () => {
    return (
      <View style={styles.emptyContainer}>
        <Text style={{ color: colors.white.color }}>{Strings.NO_LEDGERS}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {response.isLoading && pageNo === 1 ? (
        <View style={styles.emptyContainer}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(item) => item.id}
          nestedScrollEnabled={true}
          scrollEnabled={true}
          ListEmptyComponent={onEmptyList}
          ListFooterComponent={() => <View style={styles.footerHeight} />}
          onEndReached={onListEnd}
          renderItem={({ item }) => (
            <LedgerItem
              date={item.createdDate}
              transactionType={item.transactionType}
              docNo={item.docNumber}
              credit={item.creditAmount}
              debit={item.debitAmount}
              // isLoading={response.isLoading}
              isLoading={false}
            />
          )}
          ListHeaderComponent={
            <>
              <CustomerLedgerSummaryCard
                dateFilterDates={{
                  startDate: selectedDates.startDate,
                  endDate: selectedDates.endDate,
                }}
              />
              <MonthlyLedgerSummary />
              <Divider style={styles.divider} />
            </>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(2),
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: hp(10),
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    marginVertical: hp(1),
  },
  footerHeight: {
    height: hp(4),
  },
});

export default LedgerList;
