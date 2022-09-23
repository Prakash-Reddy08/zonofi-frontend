import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { colors } from '@zonofi/field-collection-design-system';
import {
  getDefaultOnNull,
  Strings,
  usePagination,
} from '@zonofi/zono-money-helpers';
import { fontConfig, LoadingSpinner } from '@zonofi/zono-money-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import { ItemCollectionReportList } from '../item-collection-report-list/item-collection-report-list';
import {
  getTeamMember,
  InvoicesEntity,
  store,
  useGetPaymentsReportsMutation,
} from '@zonofi/zono-money-store';

interface CollectionReportListProps {
  selectedDate: string;
}

interface PaymentListItem {
  retailerName: string;
  invoiceNumber: string;
  invoiceDate: string;
  amount: number;
  paymentMode: string;
}
export const CollectionReportList: React.FC<CollectionReportListProps> = ({
  selectedDate,
}) => {
  const [list, setList] = React.useState<PaymentListItem[]>([]);
  const teamMember = getTeamMember(store.getState());
  const [fetch, response] = useGetPaymentsReportsMutation();
  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();

  React.useEffect(() => {
    if (
      teamMember &&
      teamMember?.senderWorkspace.id &&
      teamMember.teamInviteId
    ) {
      fetch({
        sellerWorkspaceId: teamMember?.senderWorkspace.id,
        teamMemberId: teamMember.teamInviteId,
        endDate: `${selectedDate} 23:59:59`,
        startDate: `${selectedDate} 00:00:00`,
        pageNo: pageNo,
        pageSize: 5,
      });
    }
  }, [pageNo, selectedDate]);

  React.useEffect(() => {
    paginate(response, response.data?.payments, parseData);
  }, [response]);

  const parseData = () => {
    if (response.data?.payments) {
      const parsedList: PaymentListItem[] = [];
      response.data.payments.map((payment) => {
        payment.invoices &&
          payment.invoices?.map((invoice) => {
            parsedList.push({
              retailerName: invoice.customerName,
              amount: invoice.amountCleared,
              invoiceDate: getDefaultOnNull(payment?.paymentDate),
              invoiceNumber: invoice.referenceInvoiceNumber,
              paymentMode: getDefaultOnNull(payment?.paymentMode),
            });
          });
      });
      setList([...list, ...parsedList]);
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
        <ItemCollectionReportList
          amount={item.amount}
          date={item.invoiceDate}
          invoiceNumber={item.invoiceNumber}
          name={item.retailerName}
          mode={item.paymentMode}
        />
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
