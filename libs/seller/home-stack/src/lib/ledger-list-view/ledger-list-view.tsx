import { ShimmerText } from '@zonofi/field-collection-design-system';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  getWorkspace,
  LedgerList,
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

/* eslint-disable-next-line */
export interface LedgerListViewProps {
  workspaceId: string;
  partyWorkspaceId: string;
  range: { startDate: Date; endDate: Date };
}

export const LedgerListView: React.FC<LedgerListViewProps> = ({
  workspaceId,
  partyWorkspaceId,
  range,
}) => {
  const [fetch, response] = useLazyGetLedgerTransactionsQuery();
  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();
  const [list, setList] = useState<LedgerList[]>([]);

  React.useEffect(() => {
    if (workspaceId && partyWorkspaceId) {
      fetch({
        workspaceId: workspaceId,
        params: {
          partyWorkspaceId: partyWorkspaceId,
          fromDate: getFormattedDate(range.startDate, 'slashed'),
          toDate: getFormattedDate(range.endDate, 'slashed'),
          pageNo: pageNo,
        },
      });
    }
  }, [workspaceId, partyWorkspaceId, range, pageNo]);
  console.warn(response);

  const parseData = () => {
    if (response.data) {
      setList([...list, ...response.data]);
    }
  };

  React.useEffect(() => {
    if (response.isSuccess && response.data) {
      paginate(response, response.data, parseData);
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
    if (!config.noMoreData) {
      nextPage();
    } else {
      stopPagination();
    }
  };
  const ref1 = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!response.isLoading) {
        ref1.current?.show();
      } else {
        ref1.current?.hide();
      }
    }, 1000);
  }, [response.isLoading]);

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
        return (
          <ShimmerText
            ref={ref1}
            text={getFormattedDate(title, 'long-simple')}
            textStyle={styles.date}
          />
        );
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
    lineHeight: hvp(36),
    color: colors.white.color,
  },
});

export default LedgerListView;
