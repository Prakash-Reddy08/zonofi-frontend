import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
  ThemeContext,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
} from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { InvoiceLine } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { InvoiceDetailsDrawer } from '../invoice-details-drawer/invoice-details-drawer';
import { getFormattedAmount } from '@zonofi/common';

interface InvoiceDetailsListProps {
  invoiceLineData: InvoiceLine[];
  invoiceId: string;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
}

export const InvoiceDetailsList: React.FC<InvoiceDetailsListProps> = ({
  invoiceLineData,
  invoiceId,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [toast, setToast] = useState(false);
  const [isOpenDrawer, setOpenDrawer] = useState(false);
  const [selectedLine, setSelectedLine] = useState<InvoiceLine>();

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
        skuCode: (
          <TouchableOpacity
            onPress={() => {
              setSelectedLine(item);
              setOpenDrawer(true);
            }}
          >
            <Text
              style={{
                color: theme.enableEdit ? theme.text.primary : theme.secondary,
                textDecorationLine: 'underline',
                textDecorationColor: theme.secondary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {!_.isEmpty(item?.skuCode) ? item?.skuCode : item?.sku ?? '-'}
            </Text>
          </TouchableOpacity>
        ),
        productTitle: (
          <View style={{ flexDirection: 'column', alignItems: 'center' }}>
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {(item?.productTitle || item?.name) ?? '-'}
            </Text>
          </View>
        ),
        batchAndExpiryDate: (
          <View style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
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
              {!_.isNull(item?.expiryDate) && !_.isUndefined(item?.expiryDate)
                ? formatDate(item?.expiryDate)
                : '-'}
            </Text>
          </View>
        ),

        pts: getFormattedAmount(item?.listPrice) ?? '-',
        orderedQuantity: item?.orderedQuantity ?? '-',
        invoicedQuantity: item?.invoicedQuantity ?? '-',
        schemeSavings: item.lineDiscount ?? '-',
        taxAmount: item?.taxApplied ?? '-',
        invoicedAmount: getFormattedAmount(item?.lineTotalWithTax) ?? '-',
        orderId: item?.refOrderNumber ?? '-',
        ptr: getFormattedAmount(item?.InvoicePTR) ?? '-',
        poNo: item?.trackPONumber ?? '-',
        coNo: !_.isEmpty(item?.erpOrderNumber) ? item?.erpOrderNumber : '-',
        mrp: getFormattedAmount(item?.InvoiceMRP) ?? '-',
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
    () => {}
  );

  return (
    <View style={{ flex: 1 }}>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(invoiceLineData ?? []) ?? []}
        minHeight={'72vh'}
        maxHeight={'72vh'}
      />
      <InvoiceDetailsDrawer
        open={isOpenDrawer}
        closeDrawer={() => setOpenDrawer(false)}
        lineData={selectedLine}
        invoiceId={invoiceId}
      />
    </View>
  );
};

export default InvoiceDetailsList;
