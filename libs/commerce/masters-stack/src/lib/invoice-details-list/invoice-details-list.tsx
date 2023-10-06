import React, { useContext, useState } from 'react';
import { View, Text } from 'react-native';
import {
  ThemeContext,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  colors,
} from '@zonofi/shared';
import { Toast, ToastType, Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { InvoiceLine } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface InvoiceDetailsListProps {
  invoiceLineData: InvoiceLine[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  handleNavigate: (id: string) => void;
  handleDownload: (id: string) => void;
}

export const InvoiceDetailsList: React.FC<InvoiceDetailsListProps> = ({
  invoiceLineData,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
  handleNavigate,
  handleDownload,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [toast, setToast] = useState(false);

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  const formatDate = (inputDate: string | Date) => {
    const date = new Date(inputDate);
    return `${date.getDate().toString().padStart(2, '0')}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')}/${date.getFullYear()}`;
  };

  // {!_.isNull(invoiceDetails?.LRDate) && !_.isUndefined(invoiceDetails?.LRDate)
  //   ? `LR Date ${formatDate(invoiceDetails?.LRDate)}`
  //   : ''}

  const getRowCellDataMap = (invoiceLineData: InvoiceLine[]) => {
    return invoiceLineData.map((item: InvoiceLine) => {
      return {
        skuCode: item?.skuCode ?? '-',
        productTitle: (
          <View style={{ flexDirection: 'column', alignItems: 'center' }}>
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {item?.name ?? '-'}
            </Text>
          </View>
        ),
        batchAndExpiryDate: (
          <View style={{ flexDirection: 'column', alignItems: 'center' }}>
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {item?.batchCode}
            </Text>
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {!_.isNull(item?.batchExpiryDate) &&
              !_.isUndefined(item?.batchExpiryDate)
                ? formatDate(item?.batchExpiryDate)
                : '-'}
            </Text>
          </View>
        ),
        pts: item?.PTS ?? '-',
        orderedQuantity: item?.orderedQuantity ?? '-',
        invoicedQuantity: item?.invoicedQuantity ?? '-',
        schemeSavings: item.lineDiscount ?? '-',
        taxAmount: item?.taxApplied ?? '-',
        invoicedAmount: item?.lineTotalWithTax ?? '-',
        orderId: item?.refOrderNumber ?? '-',
        poNo: item?.trackPONumber ?? '-',
        coNo: !_.isEmpty(item?.erpOrderNumber) ? item?.erpOrderNumber : '-',
        mrp: item?.MRP ?? '-',
        freeQuantity: item?.freeQuantity ?? '-',
        bouncedQuantity: item?.bouncedQuantity ?? '-',
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    Z_SVGS.SortIcon,
    handleNavigate
  );

  return (
    <View style={{ flex: 1, zIndex: -1 }}>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(invoiceLineData ?? []) ?? []}
      />
    </View>
  );
};

export default InvoiceDetailsList;
