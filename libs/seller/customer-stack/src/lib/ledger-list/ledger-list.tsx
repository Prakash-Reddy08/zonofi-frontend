import {
  getCustomerInvoiceItemData,
  getWorkspaceId,
  PartyAccountBook,
  useLazyGetCustomerLedgerQuery,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import {
  getCurrentFinancialYearDates,
  useAppSelector,
} from '@zonofi/seller-utilities';
import { areNil, Strings, usePagination } from '@zonofi/zono-money-helpers';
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
/* eslint-disable-next-line */
export interface LedgerListProps {}

const DATE_FORMAT = 'YYYY-MM-DD hh:mm:ss';
export const LedgerList: React.FC<LedgerListProps> = () => {
  const [fetch, response] = useLazyGetCustomerLedgerQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customer = useAppSelector(getCustomerInvoiceItemData);
  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();
  const [list, setList] = React.useState<PartyAccountBook[]>([]);

  React.useEffect(() => {
    if (!areNil([workspaceId, customer?.inviteId])) {
      fetch({
        sellerWorkspaceId: workspaceId,
        inviteId: customer?.inviteId,
        startDate: getCurrentFinancialYearDates(DATE_FORMAT).fiscalStart,
        endDate: getCurrentFinancialYearDates(DATE_FORMAT).fiscalEnd,
        pageNo: pageNo,
        pageSize: 6,
      });
    }
  }, [workspaceId, customer?.inviteId, pageNo]);

  const parseData = () => {
    if (response?.data?.partyAccountBook) {
      setList([...list, ...response?.data?.partyAccountBook]);
    }
  };

  React.useEffect(() => {
    if (!response.isFetching && response?.isSuccess && response.data) {
      paginate(response, response.data?.partyAccountBook, parseData);
    }
  }, [response]);

  const onListEnd = () => {
    if (!config.noMoreData) {
      nextPage();
    } else {
      stopPagination();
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
      <CustomerLedgerSummaryCard />
      {/* <MonthlyLedgerSummary /> */}
      <Divider style={styles.divider} />
      {response.isFetching && pageNo === 1 ? (
        <View style={styles.emptyContainer}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={onEmptyList}
          onEndReached={onListEnd}
          renderItem={({ item }) => (
            <LedgerItem
              date={item.createdDate}
              transactionType={item.transactionType}
              docNo={item.docNumber}
              credit={item.creditAmount}
              debit={item.debitAmount}
              isLoading={response.isLoading}
            />
          )}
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
});

export default LedgerList;
