import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { colors } from '@zonofi/field-collection-design-system';
import {
  Strings,
  usePagination,
} from '@zonofi/zono-money-helpers';
import { fontConfig, LoadingSpinner } from '@zonofi/zono-money-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import {
  getTeamMember,
  Invoice,
  store,
  useGetPendingInvoicesMutation,
} from '@zonofi/zono-money-store';
import { ItemPendingInvoicesReportList } from '../item-pending-invoices-report-list/item-pending-invoices-report-list';

interface PendingInvoicesReportListProps {
  selectedDate: string;
}

export const PendingInvoicesReportList: React.FC<
  PendingInvoicesReportListProps
> = ({ selectedDate }) => {
  const [list, setList] = React.useState<Invoice[]>([]);
  const teamMember = getTeamMember(store.getState());
  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();
  const [fetch, response] = useGetPendingInvoicesMutation();

  React.useEffect(() => {
    if (teamMember && teamMember?.senderWorkspace.id) {
      fetch({
        sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        teamMemberId: teamMember?.id,
        startDate: `${'2022-08-08'} 00:00:00`,
        endDate: `${'2022-10-28'} 23:59:59`,
        pageNo: pageNo,
        pageSize: 5,
      });
    }
  }, [pageNo, selectedDate]);

  React.useEffect(() => {
    paginate(response, response.data?.invoices, parseData);
  }, [response]);

  const parseData = () => {
    if (response.data?.invoices) {
      setList([...list, ...response.data?.invoices]);
    }
  };

  return config.loading && pageNo === 1 ? (
    <LoadingSpinner size={'large'} />
  ) : !_.isEmpty(list) ? (
    <FlatList
      data={list}
      ListFooterComponent={() =>
        config.paginatedLoading ? <LoadingSpinner size={'small'} /> : null
      }
      onEndReachedThreshold={0.001}
      onEndReached={() => {
        if (!config.noMoreData) {
          nextPage();
        } else {
          stopPagination();
        }
      }}
      renderItem={({ item }) => (
        <ItemPendingInvoicesReportList invoice={item} />
      )}
    />
  ) : (
    <View style={styles.view}>
      <Text style={styles.text}>
        {Strings.NO_AT_MOMENT.replace('X', 'Payments')}
      </Text>
    </View>
  );
};
const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 20,
    color: colors.white.color,
  },
  view: {
    backgroundColor: colors.charlestonGrey.color,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(5),
    paddingVertical: hp(5),
  },
});
