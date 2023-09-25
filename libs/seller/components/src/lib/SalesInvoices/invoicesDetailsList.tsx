import React, { useContext, useState } from 'react';
import { TouchableOpacity, View, Image, ActivityIndicator } from 'react-native';
import {
  ThemeContext,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  colors,
} from '@zonofi/shared';
import { Toast, ToastType, Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { Loaders } from './invoiceDetailsDrawer';

interface InvoicesDetailsListProps {
  invoiceLineData: any[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  handleNavigate: (id: string) => void;
  handleDownload: (id: string) => void;
  loaders: Loaders;
}

export interface ToastObj {
  title: ToastType;
  message: string;
}

export const InvoicesDetailsList: React.FC<InvoicesDetailsListProps> = ({
  invoiceLineData,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
  handleNavigate,
  handleDownload,
  loaders,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [toast, setToast] = useState(false);
  const [toastMessage, setToastMessage] = useState<ToastObj>();

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);


  const getRowCellDataMap = (invoiceLineData: any[]) => {
    return invoiceLineData.map((item: any) => {
      return {
        orderNo: item?.amountCleared,
        poNo: item?.amountCleared,
        skuCode: item?.amountCleared,
        productTitle: item?.amountPaid,
        pts: item?.amountCleared,
        mrp: item?.amountCleared,
        batchAndExpiryDate: item?.amountCleared,
        orderedQuantity: item?.amountCleared,
        invoicedQuantity: item?.amountCleared,
        invoicedAmount: item?.amountCleared,
        freeQuantity: item?.amountCleared,
        bouncedQuantity: item?.amountCleared,
        coNo: item?.amountCleared,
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
      <Toast
        open={toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={toastMessage?.title}
        description={toastMessage?.message}
        toastType={toastMessage?.title}
      />
    </View>
  );
};
