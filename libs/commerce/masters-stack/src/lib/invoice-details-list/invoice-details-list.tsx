import React, { useContext, useState } from 'react';
import {  View,} from 'react-native';
import {
  ThemeContext,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  colors,
} from '@zonofi/shared';
import { Toast, ToastType, Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';


interface InvoiceDetailsListProps {
  invoiceLineData: any[];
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

  const getRowCellDataMap = (invoiceLineData: any[]) => {
    return invoiceLineData.map((item: any) => {
      return {
        skuCode: item?.skuCode,
        productTitle: item?.productTitle,
        batchAndExpiryDate: item?.amountCleared,
        pts: item?.pts,
        orderedQuantity: item?.orderedQty,
        invoicedQuantity: item?.invoicedQty,
        schemeSavings: item.schemeSavings,
        taxAmount: item?.taxAmount,
        invoicedAmount: item?.invoicedAmount,
        orderId: item?.orderId,
        poNo: item?.poNo,
        coNo: item?.coNo,
        mrp: item?.mrp,
        freeQuantity: item?.freeQty,
        bouncedQuantity: item?.bouncedQty,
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

export default InvoiceDetailsList