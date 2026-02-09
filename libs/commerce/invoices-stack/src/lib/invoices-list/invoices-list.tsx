import React, {
  useContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
} from 'react';
import { ThemeContext, AllInclusiveTable, SHARED_SVGS } from '@zonofi/shared';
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
import { StyleSheet } from 'react-native';
import { ChatActionType, getFormattedAmount } from '@zonofi/common';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import './invoices-list.scss';
import { Tooltip } from '@mui/material';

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

// Custom hook for ellipsis tooltip
const useEllipsisTooltip = () => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [isEllipsed, setIsEllipsed] = React.useState(false);

  const checkEllipsis = useCallback(() => {
    if (!ref.current) return;
    const element = ref.current;
    setIsEllipsed(element.scrollWidth > element.clientWidth);
  }, []);

  useEffect(() => {
    checkEllipsis();
    window.addEventListener('resize', checkEllipsis);
    return () => window.removeEventListener('resize', checkEllipsis);
  }, [checkEllipsis]);

  return { ref, isEllipsed };
};

// Helper function for getting display doc number
const getDisplayDocNumber = (item: Invoice): string => {
  return item?.docNumber && !_.isEmpty(item?.docNumber)
    ? item?.docNumber
    : item?.referenceInvoiceNumber;
};

// Separate component for customer name cell to use hooks properly
const CustomerNameCell: React.FC<{ customerName?: string; theme: any }> = ({
  customerName,
  theme,
}) => {
  const { ref: nameRef, isEllipsed } = useEllipsisTooltip();

  return (
    <div style={styles.customerNameContainer}>
      <ZoAvatar
        title={customerName ?? ''}
        shape="round"
        variant={AvatarSizeVariants.LARGE}
      />
      <Tooltip
        title={customerName ?? '-'}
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
          {customerName ?? '-'}
        </span>
      </Tooltip>
    </div>
  );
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

      return {
        // invoiceNumberDate: (
        //   <CheckboxNavigate
        //     title={
        //       <div style={styles.invoiceNumberDateContainer}>
        //         <span
        //           style={styles.invoiceLink}
        //           onClick={() => {
        //             dispatch(
        //               updateChatActionDrawer({
        //                 open: true,
        //                 type: ChatActionType.VIEW_INVOICE,
        //                 entityId: item?.id,
        //                 customerId: item?.inviteId,
        //                 onClickNavigation: () => {},
        //               })
        //             );
        //           }}
        //         >
        //           {getDisplayDocNumber(item) ?? '-'}
        //         </span>
        //         <span style={styles.invoiceDate}>
        //           {moment(item?.invoiceDate).format('Do MMM, YYYY')}
        //         </span>
        //       </div>
        //     }
        //     textOverflowLimit={25}
        //     image={
        //       bulkInvoiceDownload || bulkSendPaymentRequest ? (
        //         <button
        //           disabled={bulkSendPaymentRequest && disabled}
        //           onClick={() => {
        //             selectedIds?.some((obj) => obj.id === item?.id)
        //               ? setSelectedIds(
        //                   selectedIds.filter((x) => x.id !== item?.id)
        //                 )
        //               : setSelectedIds([
        //                   ...selectedIds,
        //                   {
        //                     id: item?.id,
        //                     docNumber: getDisplayDocNumber(item),
        //                     inviteId: item?.inviteId,
        //                     amount:
        //                       (item?.invoiceAmount || 0) -
        //                       (item?.paidAmount || 0),
        //                     invoiceDate: item?.invoiceDate,
        //                   },
        //                 ]);
        //           }}
        //           style={styles.checkboxButton}
        //         >
        //           {/* {(bulkInvoiceDownload || bulkSendPaymentRequest) && ( */}
        //           <img
        //             src={
        //               bulkSendPaymentRequest && disabled
        //                 ? SVGS.CheckBoxGrey
        //                 : selectedIds.some((obj) => obj.id === item.id)
        //                   ? SVGS.Checked
        //                   : SVGS.DefaultCheck
        //             }
        //             style={styles.checkboxImage}
        //             alt="checkbox"
        //           />
        //           {/* )} */}
        //         </button>
        //       ) : null
        //     }
        //     isHyperLink={true}
        //     navigate={() => {
        //       dispatch(
        //         updateChatActionDrawer({
        //           open: true,
        //           type: ChatActionType.VIEW_INVOICE,
        //           entityId: item?.id,
        //           customerId: item?.inviteId,
        //           onClickNavigation: () => {},
        //         })
        //       );
        //     }}
        //   />
        // ),
        invoiceNumberDate: (
          <div className="invoice-number-container">
            {/* Checkbox */}
            {(bulkInvoiceDownload || bulkSendPaymentRequest) && (
              <button
                className="invoice-checkbox"
                disabled={bulkSendPaymentRequest && disabled}
                onClick={(e) => {
                  e.stopPropagation();
                  selectedIds?.some((obj) => obj.id === item?.id)
                    ? setSelectedIds(
                        selectedIds.filter((x) => x.id !== item?.id)
                      )
                    : setSelectedIds([
                        ...selectedIds,
                        {
                          id: item?.id,
                          docNumber: getDisplayDocNumber(item),
                          inviteId: item?.inviteId,
                          amount:
                            (item?.invoiceAmount || 0) -
                            (item?.paidAmount || 0),
                          invoiceDate: item?.invoiceDate,
                        },
                      ]);
                }}
              >
                <img
                  src={
                    bulkSendPaymentRequest && disabled
                      ? SVGS.CheckBoxGrey
                      : selectedIds.some((obj) => obj.id === item.id)
                        ? SVGS.Checked
                        : SVGS.DefaultCheck
                  }
                  alt="checkbox"
                />
              </button>
            )}

            {/* Invoice number + date */}
            <div className="invoice-text-wrapper" id="generic-table-cell-text">
              <span
                className="invoice-number-link"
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
                {getDisplayDocNumber(item) ?? '-'}
              </span>

              <span className="invoice-date">
                {moment(item?.invoiceDate).format('Do MMM, YYYY')}
              </span>
            </div>
          </div>
        ),

        status: <InvoiceStatusTags invoiceStatus={item?.invoiceStatus} />,
        customerName: (
          <CustomerNameCell customerName={item?.customerName} theme={theme} />
        ),
        dueDate: !_.isNull(item?.dueDate)
          ? moment(item?.dueDate).format('Do MMM, YYYY')
          : '-',
        invoiceAmount: getFormattedAmount(item?.invoiceAmount, true),
        reminders: <InvoiceMessageStatus messageStatus={messageStatus} />,
        engaged: <InvoiceEngagedStatus engagedStatus={engagedStatus} />,
        action: (
          <InvoiceDownloadAction
            docNumber={getDisplayDocNumber(item)}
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
                    docNumber: getDisplayDocNumber(item),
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

  const selectableInvoices = (invoicesList || []).filter(
    (invoice) =>
      invoice?.invoiceStatus === 'PP' || invoice?.invoiceStatus === 'P'
  );

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === selectableInvoices.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      if (selectedIds?.length === selectableInvoices.length) {
        setSelectedIds([]);
      } else {
        setSelectedIds(
          selectableInvoices.map((invoice) => ({
            id: invoice.id,
            docNumber: getDisplayDocNumber(invoice),
            inviteId: invoice.inviteId,
            amount: invoice.invoiceAmount - invoice.paidAmount,
            invoiceDate: invoice.invoiceDate,
          }))
        );
      }
    },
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

const styles = StyleSheet.create({
  invoiceNumberDateContainer: {
    display: 'flex',
    flexDirection: 'column',
  },
  invoiceLink: {
    fontSize: '14px',
    color: '#34a7e8',
    textDecoration: 'underline',
    cursor: 'pointer',
  },
  invoiceDate: {
    fontSize: '12px',
    color: '#8c8c8c',
  },
  checkboxButton: {
    background: 'none',
    border: 'none',
    paddingRight: 20,
    paddingLeft: 5,
    cursor: 'pointer',
  },
  checkboxImage: {
    height: 15,
    width: 15,
  },
  customerNameContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    maxWidth: 220,
    overflow: 'hidden',
  },
});
