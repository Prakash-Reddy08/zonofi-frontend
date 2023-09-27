import React, { useContext, useState } from 'react';
import { View } from 'react-native';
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

  const getRowCellDataMap = (invoiceLineData: InvoiceLine[]) => {
    return invoiceLineData.map((item: InvoiceLine) => {
      return {
        skuCode: item?.skuCode,
        productTitle: item?.name,
        batchAndExpiryDate: item?.batchExpiryDate,
        pts: item?.PTS,
        orderedQuantity: '',
        invoicedQuantity: item?.invoicedQuantity,
        schemeSavings: item.lineDiscount,
        taxAmount: item?.taxApplied,
        invoicedAmount: item?.listPriceWithTax,
        orderId: '',
        poNo: '',
        coNo: '',
        mrp: '',
        freeQuantity: item?.freeQuantity,
        bouncedQuantity: '',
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
