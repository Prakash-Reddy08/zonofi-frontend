import React, {
  useContext,
  useState,
  Dispatch,
  SetStateAction,
  useRef,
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
} from '@zonofi/shared';
import { Toast, ToastType, Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { Invoice } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { CheckboxNavigate } from '@zonofi/shared';
import _ from 'lodash';
import Popup from 'reactjs-popup';
export interface Loaders  {
  pdf: boolean;
  message: boolean;
  id: string;
}

interface InvoicesListProps {
  invoicesList: Invoice[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  selectedIds: { id: any; docNumber: any }[];
  setSelectedIds: Dispatch<SetStateAction<{}[]>>;
  setSortDirection: (value: string) => void;
  handleNavigate: (id: string) => void;
  handleDownload: (id: string, docNumber: string) => void;
  loaders: Loaders;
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

export const getStatus = (status: string, theme: any) => {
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
  handleDownload,
  loaders,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [toast, setToast] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const popupRef = useRef(null) as any;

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
        setSelectedIds(
          invoicesList?.map((invoice) => {
            return { id: invoice.id, docNumber: invoice.docNumber };
          })
        );
      }
    },
  };

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  const renderOrderNumbers = (orderNumberList: string[]) => {
    return orderNumberList?.length > 0 ? (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={{
            fontSize: 14,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            marginRight: 3,
          }}
        >
          {orderNumberList[0]}
        </Text>
        {orderNumberList?.length > 1 && (
          <TouchableOpacity>
            <Popup
              ref={popupRef}
              trigger={
                <View>
                  <Text
                    style={[
                      styles.extraValue,
                      {
                        color: theme.enableEdit
                          ? colors.manatee.color
                          : '#4481B4',
                        textDecorationLine: 'underline',
                        textDecorationColor: '#4481B4',
                      },
                    ]}
                  >
                    {`+ ${orderNumberList.length - 1}`}
                  </Text>
                </View>
              }
              open={openModal}
              onOpen={() => setOpenModal(true)}
              on={['focus', 'hover']}
              onClose={() => setOpenModal(false)}
              position={['bottom left', 'bottom center']}
              contentStyle={{ zIndex: 420000 }}
            >
              <View
                style={{
                  backgroundColor: theme?.menu?.background,
                  borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
                  height: 'auto',
                  width: 'auto',
                  shadowColor: '#00000029',
                  shadowOffset: {
                    width: 0,
                    height: 3,
                  },
                  flexDirection: 'column',
                  shadowOpacity: 0.6,
                  shadowRadius: 6,
                  padding: 8,
                  borderRadius: 8,
                }}
              >
                {orderNumberList?.map((x) => (
                  <Text
                    style={[
                      {
                        fontSize: 12,
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        marginBottom: 4,
                      },
                    ]}
                  >
                    {x}
                  </Text>
                ))}
              </View>
            </Popup>
          </TouchableOpacity>
        )}
      </View>
    ) : (
      '-'
    );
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
                  selectedIds?.some((obj) => obj.id === item?.id)
                    ? setSelectedIds(
                        selectedIds.filter((x) => x.id !== item?.id)
                      )
                    : setSelectedIds([
                        ...selectedIds,
                        { id: item?.id, docNumber: item?.docNumber },
                      ]);
                }}
                style={{
                  paddingRight: 20,
                  paddingLeft: 5,
                }}
              >
                <Image
                  source={{
                    uri: selectedIds.some((obj) => obj.id === item.id)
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
              handleNavigate(item?.id);
            }}
          />
        ),
        invoiceDate: moment(item?.invoiceDate).format('Do MMM, YYYY'),
        coNumber: !_.isEmpty(item?.erpOrderNmber) ? item?.erpOrderNmber : '-',
        status: getStatus(item?.invoiceStatus, theme),
        dueDate: !_.isNull(item?.dueDate)
          ? moment(item?.dueDate).format('Do MMM, YYYY')
          : '-',
        invoiceAmount: item?.invoiceAmount,
        amountPaid: item?.paidAmount,
        paymentId:
          item?.payments?.length > 0 ? item.payments[0]?.paymentRefCode : '',
        orderNumber: renderOrderNumbers(item?.refOrderNumber) ?? '-',
        action: (
          <TouchableOpacity
            onPress={() => handleDownload(item?.id, item?.docNumber)}
          >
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
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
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
  extraValue: {
    color: colors.white.color,
    fontSize: 13,
    padding: 3,
    ...fontConfig.default.regular,
  },
});
