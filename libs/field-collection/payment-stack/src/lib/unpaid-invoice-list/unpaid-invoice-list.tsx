import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import {
  areNil,
  formatDueDay,
  UnpaidItemInvoice,
  usePagination,
} from '@zonofi/zono-money-helpers';
import {
  CustomersEntity,
  selectUnpaidInvoiceItems,
  UnpaidInvoiceItem as UnpaidInvoiceItemType,
  useGetInvoiceDetailsBySellerMutation,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import React from 'react';

import { FlatList, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import UnpaidInvoiceItem from '../unpaid-invoice-item/unpaid-invoice-item';

/* eslint-disable-next-line */
export interface UnpaidInvoiceListProps {
  enteredAmount: number;
  customerInfo: CustomersEntity;
}

export const UnpaidInvoiceList: React.FC<UnpaidInvoiceListProps> = ({
  enteredAmount,
  customerInfo,
}) => {
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  const [fetch, response] = useGetInvoiceDetailsBySellerMutation();
  const [list, setList] = React.useState<UnpaidItemInvoice[]>([]);
  const dispatch = useDispatch();
  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();

  const args = [
    customerInfo,
    customerInfo?.inviteId,
    customerInfo.sellerWorkspaceId,
  ];

  React.useEffect(() => {
    if (!areNil(args)) {
      fetch({
        inviteId: customerInfo?.inviteId,
        sellerWorkspaceId: customerInfo?.sellerWorkspaceId,
        invoiceStatus: 'UD',
        sortBy: 'DATE',
        pageNo: pageNo,
      });
    }
  }, [customerInfo, pageNo]);

  React.useEffect(() => {
    const selectedItems = list.filter((value) => {
      return selectedIds.includes(value.id);
    });
    let sum = 0;
    const unpaidInvoices: UnpaidInvoiceItemType[] = selectedItems.map((val) => {
      sum = sum + val.amount;
      return {
        docNumber: val.invoiceNumber,
        invoiceAmount:
          enteredAmount > sum ? val.amount : enteredAmount - (sum - val.amount),
      };
    });
    dispatch(selectUnpaidInvoiceItems(unpaidInvoices));
  }, [selectedIds]);

  const onUnpaidInvoiceItemPress = (id: string) => {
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

  const selectInvoices = (list: UnpaidItemInvoice[]) => {
    let sum = 0;
    const selectedIds: string[] = [];
    list.every((value) => {
      if (sum + value.amount === enteredAmount) {
        sum = sum + value.amount;
        selectedIds.push(value.id);
        return false;
      } else if (sum + value.amount < enteredAmount) {
        sum = sum + value.amount;
        selectedIds.push(value.id);
      } else if (sum + value.amount > enteredAmount) {
        sum = sum + value.amount;
        selectedIds.push(value.id);
        return false;
      } else if (sum === enteredAmount) {
        return false;
      }

      return true;
    });
    return selectedIds;
  };


  const parseData = () => {
    if (response.data?.invoices) {
      const moreItems: UnpaidItemInvoice[] = _.orderBy(
        response.data?.invoices,
        'dueDate',
        'asc'
      )?.map((value) => {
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

  React.useEffect(() => {
    paginate(response, response.data?.invoices, parseData);
  }, [response]);

  return config.loading && pageNo === 1 ? (
    <LoadingSpinner size={'large'} />
  ) : !_.isEmpty(list) ? (
    <FlatList
      data={list}
      extraData={selectedIds}
      removeClippedSubviews={true}
      initialNumToRender={5}
      keyExtractor={(item) => item.id}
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
        <UnpaidInvoiceItem
          amount={item.amount}
          date={item.date}
          days={item.days}
          enteredAmount={enteredAmount}
          id={item.id}
          invoiceNumber={item.invoiceNumber}
          selectedIds={selectedIds}
          onPress={() => {
            onUnpaidInvoiceItemPress(item.id);
          }}
        />
      )}
    />
  ) : (
    <Text></Text>
  );
};
