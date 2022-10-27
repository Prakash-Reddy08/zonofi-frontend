import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  Strings,
  UnpaidInvoiceItem,
  useAppSelector,
} from '@zonofi/seller-utilities';
import React, { useEffect, useState } from 'react';
import { Text, View, FlatList, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { InvoiceItem } from '@zonofi/shared';
import { useDispatch } from 'react-redux';
import {
  getAmountToPay,
  getCustomerInvoiceItemData,
  showToast,
  updateSelectedInvoiceItems,
  useGetInvoiceDetailsBySellerMutation,
  SelectedInvoices,
} from '@zonofi/seller-rtk-store';
import {
  areNil,
  ErrorVariants,
  formatDueDay,
  UnpaidItemInvoice,
  usePagination,
} from '@zonofi/zono-money-helpers';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface InvoiceSettlementListProps {
  amountToPay: number;
}

export const InvoiceSettlementList: React.FC<InvoiceSettlementListProps> = ({
  amountToPay,
}) => {
  const dispatch = useDispatch();
  const [getInvoiceDetailsRequest, getInvoiceDetailsResponse] =
    useGetInvoiceDetailsBySellerMutation();
  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();
  const [list, setList] = useState<UnpaidInvoiceItem[]>([]);
  const customerItemData = useAppSelector(getCustomerInvoiceItemData);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  useEffect(() => {
    if (
      !areNil([
        customerItemData,
        customerItemData.inviteId,
        customerItemData.sellerWorkspaceId,
      ])
    ) {
      getInvoiceDetailsRequest({
        inviteId: customerItemData.inviteId,
        sellerWorkspaceId: customerItemData.sellerWorkspaceId,
        invoiceStatus: 'UD',
        pageNo: pageNo,
      });
    }
  }, [pageNo]);

  React.useEffect(() => {
    const selectedItems = list.filter((value) => {
      return selectedIds.includes(value.id);
    });
    let sum = 0;
    const selectedInvoices: SelectedInvoices[] = selectedItems.map((val) => {
      sum = sum + val.amount;
      return {
        docNumber: val.invoiceNumber,
        invoiceAmount:
          amountToPay > sum ? val.amount : amountToPay - (sum - val.amount),
      };
    });
    dispatch(updateSelectedInvoiceItems(selectedInvoices));
  }, [selectedIds]);

  const selectInvoices = (list: UnpaidItemInvoice[]) => {
    let sum = 0;
    const selectedIds: string[] = [];
    list.every((value) => {
      if (sum + value.amount === amountToPay) {
        sum = sum + value.amount;
        selectedIds.push(value.id);
        return false;
      } else if (sum + value.amount < amountToPay) {
        sum = sum + value.amount;
        selectedIds.push(value.id);
      } else if (sum + value.amount > amountToPay) {
        sum = sum + value.amount;
        selectedIds.push(value.id);
        return false;
      } else if (sum === amountToPay) {
        return false;
      }

      return true;
    });
    return selectedIds;
  };

  const parseData = () => {
    if (getInvoiceDetailsResponse?.data?.invoices) {
      const moreItems: UnpaidInvoiceItem[] = _.orderBy(
        getInvoiceDetailsResponse?.data?.invoices,
        'dueDate',
        'asc'
      ).map((value) => {
        return {
          amount: value.invoiceAmount - value.paidAmount,
          date: value.invoiceDate,
          days: formatDueDay(value.dueDate),
          id: value.id,
          invoiceNumber: value.referenceInvoiceNumber,
        };
      });
      setList([...list, ...moreItems]);
      const ids = selectInvoices(moreItems);
      setSelectedIds(ids);
    }
  };

  useEffect(() => {
    if (
      getInvoiceDetailsResponse?.isSuccess &&
      getInvoiceDetailsResponse?.data
    ) {
      paginate(
        getInvoiceDetailsResponse,
        getInvoiceDetailsResponse?.data?.invoices,
        parseData
      );
    } else if (
      getInvoiceDetailsResponse?.isError &&
      //@ts-ignore
      getInvoiceDetailsResponse?.error?.data?.message
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: getInvoiceDetailsResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [getInvoiceDetailsResponse]);

  const onItemPress = (id: string) => {
    if (selectedIds.includes(id)) {
      const temp = selectedIds;
      const filtered = temp.filter((val) => val !== id);
      setSelectedIds(filtered);
    } else {
      const updated = [...selectedIds, id];
      const selectedItems = list.filter((value) => {
        return updated.includes(value.id);
      });
      setSelectedIds(selectInvoices(selectedItems));
    }
  };

  const onListEnd = () => {
    if (!config.noMoreData) {
      nextPage();
    } else {
      stopPagination();
    }
  };

  const onEmptyList = () => {
    if (getInvoiceDetailsResponse?.isLoading)
      return (
        <View style={styles.emptyContainer}>
          <Text style={{ color: colors.white.color }}>
            {Strings.NO_INVOICES}
          </Text>
        </View>
      );
    else {
      return null;
    }
  };

  const onPageLoading = () => {
    if (config.paginatedLoading) {
      return <LoadingSpinner size={'small'} />;
    } else {
      return null;
    }
  };

  return (
    <View style={styles.flex1}>
      <View style={styles.container}>
        <Text style={styles.regularText}>{Strings.SELECT_INVOICE_SETTLE}</Text>
      </View>
      {config.loading && pageNo === 1 ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <FlatList
          data={list}
          extraData={selectedIds}
          removeClippedSubviews={true}
          initialNumToRender={5}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={onEmptyList}
          ListFooterComponent={onPageLoading}
          onEndReachedThreshold={0.001}
          onEndReached={onListEnd}
          renderItem={({ item }) => (
            <InvoiceItem
              selectedIds={selectedIds}
              id={item.id}
              amount={item.amount}
              invoiceNumber={item.invoiceNumber}
              date={item.date}
              days={item.days}
              onPress={() => {
                onItemPress(item.id);
              }}
              font={{
                fontLight: fontConfig.default.firaSansBook,
                fontRegular: fontConfig.default.regular,
                fontBold: fontConfig.default.bold,
                fontMedium: fontConfig.default.medium,
              }}
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingTop: hp(1), paddingBottom: hp(2) },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  flex1: { flex: 1 },
});

export default InvoiceSettlementList;
