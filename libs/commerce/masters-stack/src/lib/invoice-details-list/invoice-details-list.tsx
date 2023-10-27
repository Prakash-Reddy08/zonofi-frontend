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
import { CustomerInviteResponse, InvoiceLine } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { InvoiceDetailsDrawer } from '../invoice-details-drawer/invoice-details-drawer';

interface InvoiceDetailsListProps {
  invoiceLineData: InvoiceLine[];
  invoiceId: string;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  handleDownload: () => void;
  paymentData: CustomerInviteResponse;
  isDownloading?: boolean;
}

export const InvoiceDetailsList: React.FC<InvoiceDetailsListProps> = ({
  invoiceLineData,
  invoiceId,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
  handleDownload,
  paymentData,
  isDownloading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [toast, setToast] = useState(false);
  const [isOpenDrawer, setOpenDrawer] = useState(false);
  const [selectedLine, setSelectedLine] = useState<InvoiceLine>()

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
          <TouchableOpacity onPress={() => {
            setSelectedLine(item)
            setOpenDrawer(true)
            }}>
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
    () => {}
  );

  return (
    <View style={{ flex: 1, zIndex: -1 }}>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(invoiceLineData ?? []) ?? []}
      />
      <InvoiceDetailsDrawer
        open={isOpenDrawer}
        closeDrawer={() => setOpenDrawer(false)}
        lineData={selectedLine}
        invoiceId={invoiceId}
        paymentData={paymentData}
        handleDownload={handleDownload}
        isDownloading={isDownloading}
      />
    </View>
  );
};

export default InvoiceDetailsList;
