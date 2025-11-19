import {
  PaymentInvoiceMap,
  ColumnConfig,
  ColumnKey,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  ThemeContext,
  getLedgerDocType,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import { getFormattedAmount } from '@zonofi/common';

/* eslint-disable-next-line */
export interface PaymentInfoListProps {
  data: PaymentInvoiceMap[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const PaymentInfoList: React.FC<PaymentInfoListProps> = ({
  data,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const formatDate = (inputDate: string | Date) => {
    const date = new Date(inputDate);
    return `${date.getDate().toString().padStart(2, '0')}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')}/${date.getFullYear()}`;
  };

  const getRowCellDataMap = (payments: PaymentInvoiceMap[]) => {
    return payments?.map((item) => {
      return {
        invoiceDate: item?.invoice
          ? formatDate(item?.invoice?.invoiceDate)
          : '-',
        dueDate: item?.invoice ? formatDate(item?.invoice?.dueDate) : '-',
        invoiceNumber: item?.invoice ? item?.invoice?.docNumber : '-',
        transactionType: item?.invoice
          ? getLedgerDocType(item?.invoice?.docType)
          : '-',
        invoiceAmount: item?.invoice
          ? getFormattedAmount(item?.invoice?.invoiceAmount, true)
          : '-',
        amountCleared: getFormattedAmount(item?.amountCleared, true),
        totalSettled: item?.invoice
          ? getFormattedAmount(item?.invoice?.paidAmount, true)
          : '-',
        totalPending: item?.invoice
          ? getFormattedAmount(
              item?.invoice?.invoiceAmount - item?.invoice?.paidAmount,
              true,
            )
          : '-',
      };
    });
  };

  const newColumns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {},
  );

  return (
    <View style={{ zIndex: -1, flex: 1 }}>
      <AllInclusiveTable
        data={getRowCellDataMap(data) ?? []}
        columns={newColumns}
      />
    </View>
  );
};

export default PaymentInfoList;
