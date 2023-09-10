import React, {
  useContext,
  useState,
  useRef,
  Dispatch,
  SetStateAction,
} from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';
import {
  ThemeContext,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  colors,
  fontConfig,
  downloadPdf,
} from '@zonofi/shared';
import { Toast, ToastType, Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
// import InvoiceDetailsDrawer from './InvoiceDetailsDrawer';
import {
  getWorkspaceId,
  useLazyDownloadInvoiceDetailsQuery,
  useAppSelector,
  Invoice,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { CheckboxNavigate } from '@zonofi/shared';
import { InvoiceDetailsDrawer } from './invoiceDetailsDrawer';
import { AlertMessage } from '../AlertMessage';

interface InvoicesListProps {
  invoicesList: Invoice[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  selectedIds: string[];
  setSelectedIds: Dispatch<SetStateAction<string[]>>;
  setSortDirection: (value: string) => void;
  handleNavigate: (id: string) => void;
}

enum PaymentCodes {
  All_Payments = '',
  Pending = 'P',
  PartiallyPaid = 'PP',
  Paid = 'PD',
  Cancelled = 'C',
  OverDue = 'OD',
  UnPaid = 'UD',
}

export interface ToastObj {
  title: ToastType;
  message: string;
}

const getTag = (mainText: string, background: string, color: string) => (
  <View
    style={[
      {
        backgroundColor: background,
        borderColor: 'transparent',
        borderRadius: 5,
      },
      styles.tagContainer,
    ]}
  >
    <Text style={[styles.tagText, { color: color }]}>{mainText}</Text>
  </View>
);

export const getStatus = (status, theme) => {
  switch (status) {
    case PaymentCodes.All_Payments:
      return getTag(
        'All PAYMENTS',
        theme.orderStatusTags.submitted.backgroundColor,
        theme.orderStatusTags.submitted.text
      );
    case PaymentCodes.Cancelled:
      return getTag(
        'CANCELLED',
        theme.orderStatusTags.cancelled.backgroundColor,
        theme.orderStatusTags.cancelled.text
      );
    case PaymentCodes.PartiallyPaid:
      return getTag(
        'PARTIALLY PAID',
        theme.orderStatusTags.waiting.backgroundColor,
        theme.orderStatusTags.waiting.text
      );
    case PaymentCodes.OverDue:
      return getTag(
        'OVER DUE',
        theme.orderStatusTags.cancelled.backgroundColor,
        theme.orderStatusTags.cancelled.text
      );
    case PaymentCodes.Paid:
      return getTag(
        'PAID',
        theme.orderStatusTags.submitted.backgroundColor,
        theme.orderStatusTags.submitted.text
      );
    case PaymentCodes.Pending:
      return getTag(
        'PENDING',
        theme.orderStatusTags.waiting.backgroundColor,
        theme.orderStatusTags.waiting.text
      );
    case PaymentCodes.UnPaid:
      return getTag(
        'UN PAID',
        theme.orderStatusTags.waiting.backgroundColor,
        theme.orderStatusTags.waiting.text
      );
    default:
      return null;
  }
};

export const InvoicesList: React.FC<InvoicesListProps> = ({
  invoicesList,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
  handleNavigate,
  selectedIds,
  setSelectedIds,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [downloadInvoiceDetailsPdf] = useLazyDownloadInvoiceDetailsQuery();
  const [modal, setModal] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [toast, setToast] = useState(false);
  const [toastMessage, setToastMessage] = useState<ToastObj>();
  const [selectedId, setSelectedId] = useState('');
  const [loaders, setLoaders] = useState({
    pdf: false,
    message: false,
    id: '',
  });

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === invoicesList?.length
          ? Z_SVGS.CheckSelected
          : Z_SVGS.Neutral
        : Z_SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      if (selectedIds?.length === invoicesList?.length) {
        setSelectedIds([]);
      } else {
        setSelectedIds(invoicesList?.map((invoice) => invoice.id));
      }
    },
  };

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  const handleDownload = async (id: string) => {
    setLoaders((loaders) => ({
      ...loaders,
      pdf: true,
      id,
    }));
    const response = await downloadInvoiceDetailsPdf(id);

    if (response.isSuccess) {
      setLoaders((loaders) => ({
        ...loaders,
        pdf: false,
        id,
      }));
      downloadPdf(response.data, `${id}.pdf`);
    } else {
      setLoaders((loaders) => ({
        ...loaders,
        pdf: false,
        id,
      }));
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
    }
  };

  const getRowCellDataMap = (InvoicesList: Invoice[]) => {
    return InvoicesList.map((item: Invoice) => {
      return {
        invoiceNumber: (
          <CheckboxNavigate
            title={item.docNumber}
            image={
              <TouchableOpacity
                onPress={() => {
                  selectedIds?.includes(item?.id)
                    ? setSelectedIds(selectedIds.filter((x) => x !== item?.id))
                    : setSelectedIds([...selectedIds, item?.id]);
                }}
                style={{
                  paddingRight: 20,
                  paddingLeft: 5,
                }}
              >
                <Image
                  source={{
                    uri: selectedIds.includes(item.id)
                      ? Z_SVGS.Checked
                      : Z_SVGS.DefaultCheck,
                  }}
                  style={{
                    height: 15,
                    width: 15,
                  }}
                />
              </TouchableOpacity>
            }
            isHyperLink={true}
            navigate={() => {
              setSelectedId(item?.id);
              setModal(true);
            }}
          />
        ),
        invoiceDate: moment(item?.invoiceDate).format('Do MMM, YYYY'),
        status: getStatus(item?.invoiceStatus, theme),
        dueDate: moment(item?.dueDate).format('Do MMM, YYYY'),
        invoiceAmount: item?.invoiceAmount,
        amountPaid: item?.paidAmount,
        paymentId:
          item?.payments?.length > 0 ? item.payments[0]?.paymentRefCode : '',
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
    handleNavigate,
    checkboxData
  );

  return (
    <View style={{ flex: 1, zIndex: -1 }}>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(invoicesList ?? []) ?? []}
      />
      <InvoiceDetailsDrawer
        open={modal}
        closeDrawer={() => setModal(false)}
        selectedId={selectedId}
        handleDownload={handleDownload}
        inviteId={
          invoicesList?.find((x) => x.id === selectedId)?.inviteId ?? ''
        }
        loaders={loaders}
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

const styles = StyleSheet.create({
  tagContainer: {
    borderRadius: 3,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 17,
  },
  flexColumn: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    marginRight: 4,
    fontSize: 16,
  },
  tagText: {
    fontSize: 12,
    lineHeight: 25,
    ...fontConfig.default.regular,
  },
});
