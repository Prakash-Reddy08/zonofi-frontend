import { UnpaidItemInvoice } from '@zonofi/helpers';
import React from 'react';

import { FlatList } from 'react-native';
import { UnpaidInvoiceItem } from '../unpaid-invoice-item/unpaid-invoice-item';

/* eslint-disable-next-line */
export interface UnpaidInvoiceListProps {
  list: UnpaidItemInvoice[];
  enteredAmount: number;
}

export const UnpaidInvoiceList: React.FC<UnpaidInvoiceListProps> = ({
  list,
  enteredAmount,
}) => {
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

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
      const sum = selectedItems
        .map((val) => val.amount)
        .reduce((p, c) => p + c);
      if (sum <= enteredAmount) {
        setSelectedIds(updated);
      }
    }
  };

  const selectInvoices = () => {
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
      } else if (sum === enteredAmount) {
        return false;
      }

      return true;
    });
    return selectedIds;
  };

  React.useEffect(() => {
    const ids = selectInvoices();
    setSelectedIds(ids);
  }, []);

  return (
    <FlatList
      data={list}
      extraData={selectedIds}
      keyExtractor={(item) => item.id}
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
  );
};
