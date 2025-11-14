import React, {
  useContext,
  useState,
  Dispatch,
  SetStateAction,
  useRef,
} from 'react';
import { TouchableOpacity, View, Text, Image } from 'react-native';
import {
  ThemeContext,
  AllInclusiveTable,
  colors,
  fontConfig,
  SHARED_SVGS,
} from '@zonofi/shared';
import { SVGS, ToastType } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  Invoice,
  ColumnKey,
  ColumnConfig,
  dispatch,
  updateChatActionDrawer,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { CheckboxNavigate } from '@zonofi/shared';
import _ from 'lodash';
import Popup from 'reactjs-popup';
import {
  InvoiceDownloadAction,
  SelectedInvoiceIds,
} from '../invoice-download-action/invoice-download-action';
import {
  EngagedStatus,
  InvoiceEngagedStatus,
  InvoiceMessageStatus,
  InvoiceStatusTags,
  MessageStatus,
} from '@zonofi/commerce-common';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ChatActionType, getFormattedAmount } from '@zonofi/common';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import './invoices-list.scss';
import { Tooltip } from '@mui/material';

interface Loaders {
  pdf: boolean;
  message: boolean;
  id: string;
}

export interface CustomerDetails_ {
  customerId?: string;
  customerName?: string;
  pendingAmount?: string;
  invoices: {
    invoiceDate: string;
    amount: number;
    inviteId: string;
    invoiceId: string;
    docNumber: string;
  }[];
}

interface InvoicesListProps {
  invoicesList: Invoice[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  selectedIds: {
    id: any;
    docNumber: any;
    inviteId: string;
    amount: string;
    invoiceDate: string;
  }[];
  setSelectedIds: Dispatch<SetStateAction<{}[]>>;
  setSortDirection: (value: string) => void;
  handleNavigate: (id: string) => void;
  selectedInvoiceIds: SelectedInvoiceIds[];
  setCustomerName: React.Dispatch<React.SetStateAction<string>>;
  setPaymentReqPayloadDetails: React.Dispatch<
    React.SetStateAction<{
      amount: number;
      inviteId: string;
      invoiceId: string;
      docNumber: string;
      invoiceDate: string;
    }>
  >;
  bulkInvoiceDownload: boolean;
  bulkSendPaymentRequest: boolean;
  setCustomerDetails: React.Dispatch<React.SetStateAction<CustomerDetails_>>;
  setMultiSelection: React.Dispatch<React.SetStateAction<boolean>>;
  openSendInvoiceDrawer?: boolean;
  setOpenSendInvoiceDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedInvoiceId?: React.Dispatch<React.SetStateAction<string>>;
}

export interface ToastObj {
  title: ToastType;
  message: string;
}

export const InvoicesList: React.FC<InvoicesListProps> = ({
  invoicesList,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
  handleNavigate,
  selectedIds,
  setSelectedIds,
  selectedInvoiceIds,
  setCustomerName,
  setPaymentReqPayloadDetails,
  bulkInvoiceDownload,
  bulkSendPaymentRequest,
  setCustomerDetails,
  setMultiSelection,
  openSendInvoiceDrawer,
  setOpenSendInvoiceDrawer,
  setSelectedInvoiceId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [toast, setToast] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const popupRef = useRef(null) as any;

  const useEllipsisTooltip = () => {
    const ref = React.useRef(null);
    const [isEllipsed, setIsEllipsed] = React.useState(false);

    const checkEllipsis = () => {
      if (!ref.current) return;
      const element = ref.current;
      setIsEllipsed(element.scrollWidth > element.clientWidth);
    };

    React.useEffect(() => {
      checkEllipsis();
      window.addEventListener('resize', checkEllipsis);
      return () => window.removeEventListener('resize', checkEllipsis);
    }, []);

    return { ref, isEllipsed };
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === invoicesList?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      if (
        selectedIds?.length ===
        invoicesList?.filter(
          (invoice) =>
            invoice?.invoiceStatus === 'PD' || invoice?.invoiceStatus === 'C'
        ).length
      ) {
        setSelectedIds([]);
      } else {
        setSelectedIds(
          invoicesList
            ?.filter(
              (invoice) =>
                invoice?.invoiceStatus === 'PP' ||
                invoice?.invoiceStatus === 'P'
            )
            ?.map((invoice) => {
              return {
                id: invoice.id,
                docNumber: invoice.docNumber,
                inviteId: invoice.inviteId,
                amount: invoice.invoiceAmount - invoice.paidAmount,
                invoiceDate: invoice.invoiceDate,
              };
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

  const renderListItems = (listItems: string[]) => {
    return listItems?.length > 0 ? (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={{
            fontSize: 14,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            marginRight: 3,
          }}
        >
          {listItems[0]}
        </Text>
        {listItems?.length > 1 && (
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
                    {`+ ${listItems.length - 1}`}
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
                {listItems?.map((x) => (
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
      const disabled =
        item?.invoiceStatus === 'PD' || item?.invoiceStatus === 'C';
      const messageStatus = item?.messageStatus
        ? item?.messageStatus?.MESSAGE_SEEN
          ? MessageStatus.MESSAGE_SEEN
          : item?.messageStatus?.MESSAGE_DELIVERED
            ? MessageStatus.MESSAGE_DELIVERED
            : item?.messageStatus?.MESSAGE_SENT
              ? MessageStatus.MESSAGE_SENT
              : null
        : null;
      const engagedStatus = item?.messageStatus
        ? item?.messageStatus?.generate_payment_advice
          ? EngagedStatus.generate_payment_advice
          : item?.messageStatus?.raise_an_issue
            ? EngagedStatus.raise_an_issue
            : null
        : null;

      const { ref: nameRef, isEllipsed } = useEllipsisTooltip();

      return {
        invoiceNumberDate: (
          <CheckboxNavigate
            title={
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <span
                  style={{
                    fontSize: '14px',
                    color: '#34a7e8',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    dispatch(
                      updateChatActionDrawer({
                        open: true,
                        type: ChatActionType.VIEW_INVOICE,
                        entityId: item?.id,
                        customerId: item?.inviteId,
                        onClickNavigation: () => {},
                      })
                    );
                  }}
                >
                  {item?.docNumber ?? '-'}
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    color: '#8c8c8c',
                  }}
                >
                  {moment(item?.invoiceDate).format('Do MMM, YYYY')}
                </span>
              </div>
            }
            textOverflowLimit={25}
            image={
              <TouchableOpacity
                disabled={bulkSendPaymentRequest && disabled}
                onPress={() => {
                  selectedIds?.some((obj) => obj.id === item?.id)
                    ? setSelectedIds(
                        selectedIds.filter((x) => x.id !== item?.id)
                      )
                    : setSelectedIds([
                        ...selectedIds,
                        {
                          id: item?.id,
                          docNumber:
                            item?.referenceInvoiceNumber &&
                            !_.isEmpty(item?.referenceInvoiceNumber)
                              ? item?.referenceInvoiceNumber
                              : item?.docNumber,
                          inviteId: item?.inviteId,
                          amount:
                            (item?.invoiceAmount || 0) -
                            (item?.paidAmount || 0),
                          invoiceDate: item?.invoiceDate,
                        },
                      ]);
                }}
                style={{
                  paddingRight: 20,
                  paddingLeft: 5,
                }}
              >
                {(bulkInvoiceDownload || bulkSendPaymentRequest) && (
                  <Image
                    source={{
                      uri:
                        bulkSendPaymentRequest && disabled
                          ? SVGS.CheckBoxGrey
                          : selectedIds.some((obj) => obj.id === item.id)
                            ? SVGS.Checked
                            : SVGS.DefaultCheck,
                    }}
                    style={{
                      height: 15,
                      width: 15,
                    }}
                  />
                )}
              </TouchableOpacity>
            }
            isHyperLink={true}
            navigate={() => {
              dispatch(
                updateChatActionDrawer({
                  open: true,
                  type: ChatActionType.VIEW_INVOICE,
                  entityId: item?.id,
                  customerId: item?.inviteId,
                  onClickNavigation: () => {},
                })
              );
              // handleNavigate(item?.id);
            }}
          />
        ),
        // invoiceDate: moment(item?.invoiceDate).format('Do MMM, YYYY'),
        // coNumber: !_.isEmpty(item?.erpOrderNmber) ? item?.erpOrderNmber : '-',
        // docType: item?.docType,
        status: <InvoiceStatusTags invoiceStatus={item?.invoiceStatus} />,
        // customerName: {
        //   companyName: item?.customerName ? item.customerName : '-',
        //   profilePic: '',
        //   status: '',
        //   isHyperLink: false,
        //   onClick: () => { },
        //   textOverflowLimit: 25,
        // },
        // customerName: (
        //   <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        //     <ZoAvatar
        //       title={item?.customerName ? item.customerName : ''}
        //       shape="round"
        //       variant={AvatarSizeVariants.LARGE}
        //     />
        //     <span
        //       style={{
        //         fontFamily: theme.fontConfig.regular.fontFamily,
        //         fontSize: '16px',
        //         color: '#454545',
        //         whiteSpace: 'nowrap',
        //         overflow: 'hidden',
        //         textOverflow: 'ellipsis',
        //         maxWidth: 180,
        //       }}
        //     >
        //       {item?.customerName ?? '-'}
        //     </span>
        //   </div>
        // ),

        customerName: (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              maxWidth: 220,
              overflow: 'hidden',
            }}
          >
            <ZoAvatar
              title={item?.customerName ?? ''}
              shape="round"
              variant={AvatarSizeVariants.LARGE}
            />

            <Tooltip
              title={item?.customerName ?? '-'}
              disableHoverListener={!isEllipsed}
              componentsProps={{
                tooltip: {
                  sx: { fontSize: '12px', padding: '5px 10px' },
                },
              }}
            >
              <span
                ref={nameRef}
                style={{
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: '16px',
                  color: '#454545',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: 180,
                  display: 'inline-block',
                }}
              >
                {item?.customerName ?? '-'}
              </span>
            </Tooltip>
          </div>
        ),

        dueDate: !_.isNull(item?.dueDate)
          ? moment(item?.dueDate).format('Do MMM, YYYY')
          : '-',
        invoiceAmount: getFormattedAmount(item?.invoiceAmount, true),
        // amountPaid: getFormattedAmount(item?.paidAmount),
        // paymentId:
        //   item?.payments?.length > 0
        //     ? renderListItems(
        //         item.payments?.map((x) => x?.paymentRefCode) ?? []
        //       )
        //     : '-',
        // orderNumber: renderListItems(item?.refOrderNumber) ?? '-',
        reminders: <InvoiceMessageStatus messageStatus={messageStatus} />,
        engaged: <InvoiceEngagedStatus engagedStatus={engagedStatus} />,
        action: (
          <InvoiceDownloadAction
            docNumber={item?.docNumber}
            selectedInvoiceIds={selectedInvoiceIds}
            individualInvoiceStatus={item?.invoiceStatus}
            onOpenSendPRDrawer={() => {
              const amount = item?.invoiceAmount - item?.paidAmount;
              setCustomerDetails({
                customerId: item?.inviteId,
                customerName: item?.customerName,
                pendingAmount: amount?.toString(),
                invoices: [
                  {
                    invoiceDate: item?.invoiceDate,
                    amount: amount,
                    inviteId: item?.inviteId,
                    invoiceId: item?.id ?? '',
                    docNumber: item?.docNumber,
                  },
                ],
              });
              setMultiSelection(false);
            }}
            downLoadOptions={{
              invoiceIds: [item.id],
              downloadType: 'IL',
              downloadFormat: 'text/csv',
              includePayment: true,
              startDate: '',
              endDate: '',
            }}
            onOpenSendInvoiceDrawer={() => {
              setSelectedInvoiceId?.(item?.id);
              setOpenSendInvoiceDrawer?.(true);
            }}
          />
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    handleNavigate,
    checkboxData
  );

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(invoicesList ?? []) ?? []}
      wrapperClassName="fixActionColumn invoice-data-table"
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};

const styles = EStyleSheet.create({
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
  extraValue: {
    color: colors.white.color,
    fontSize: 13,
    padding: 3,
    ...fontConfig.default.regular,
  },
});
