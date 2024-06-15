import { PaymentInvoiceMap } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  currencyFormat,
  ThemeContext,
  TexWithTruncate,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext } from 'react';
import { View } from 'react-native';
import { getDocType } from '../ledger-list/ledger-list';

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
        billingDocumentNumber: (
          <TexWithTruncate
            title={item?.invoice?.docNumber}
            truncateValue={20}
          />
        ),
        divisionName:
          item?.divisionName || item?.invoice?.divisionName ? (
            <TexWithTruncate
              title={item?.divisionName || item?.invoice?.divisionName || ''}
              truncateValue={15}
            />
          ) : (
            '-'
          ),
        invoiceDate: formatDate(item?.invoice?.invoiceDate),
        dueDate: formatDate(item?.invoice?.dueDate),
        transactionType: getDocType(item?.invoice.docType),
        invoiceAmount: currencyFormat.format(item?.invoice?.invoiceAmount),
        amountCleared: currencyFormat.format(item?.amountCleared),
        totalSettled: currencyFormat.format(item?.invoice?.paidAmount),
        totalPending: currencyFormat.format(
          item?.invoice?.invoiceAmount - item?.invoice?.paidAmount
        ),
      };
    });
  };

  const newColumns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    () => {}
  );

  return (
    <View style={{ zIndex: -1, flex: 1 }}>
      <AllInclusiveTable
        data={getRowCellDataMap(data) ?? []}
        columns={newColumns}
        className
      />
    </View>
  );
};

export default PaymentInfoList;
