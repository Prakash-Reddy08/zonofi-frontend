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
// import InvoiceDetailsDrawer from './InvoiceDetailsDrawer';
import { InvPayment } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { Loaders } from './invoiceDetailsDrawer';

interface InvoicesDetailsListProps {
  paymentsList: InvPayment[];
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
  paymentsList,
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

  const getRowCellDataMap = (paymentsList: InvPayment[]) => {
    return paymentsList.map((item: InvPayment) => {
      return {
        paymentId: item.paymentRefCode ?? '',
        paidOn: moment(item?.paymenDate).format('Do MMM, YYYY'),
        paymentDetails: item.paymentType,
        amountPaid: item?.amountPaid,
        amountCleared: item?.amountCleared,
        action: (
          <TouchableOpacity onPress={() => handleDownload(item?.id)}>
            {loaders?.id === item?.id && loaders?.pdf ? (
              <ActivityIndicator
                color={theme?.enableEdit ? colors?.manatee.color : '#4481B4'}
                size={'small'}
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              />
            ) : (
              <Image
                source={{ uri: Z_SVGS.DownloadGrey }}
                style={{
                  width: 16,
                  height: 16,
                }}
              />
            )}
          </TouchableOpacity>
        ),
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
        data={getRowCellDataMap(paymentsList ?? []) ?? []}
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
