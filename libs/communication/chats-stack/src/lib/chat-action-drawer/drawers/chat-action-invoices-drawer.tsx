import React, { useEffect, useMemo, useState } from 'react';
import {
  AllInclusiveTable,
  ChatActionType,
  LoadingSpinner,
  MessageType,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import {
  Invoice,
  dispatch,
  getChatActionDrawer,
  getConfigByTableKey,
  getCurrentChannel,
  getPaginationKey,
  getWorkspaceId,
  updateChatActionDrawer,
  updatePaginationKey,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { Drawer } from '@mui/material';
import { Avatar } from '../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { ViewVariant } from './chat-drawer';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { CustomHeader } from '@zonofi/seller-design-system';
import { isEmpty, isNull } from 'lodash';
import moment from 'moment';

interface ChatActionDrawerProps {
  publishMessage: (type: MessageType, data: any, text?: string) => void;
}

export const ChatActionInvoicesDrawer: React.FC<ChatActionDrawerProps> = ({
  publishMessage,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId, customerId } = currentChannel || {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const pagination = useAppSelector(getPaginationKey);

  const [searchKey, setSearchKey] = useState<string>('');
  const [listOptions, setListOptions] = useState<Invoice[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<Invoice[]>([]);
  const [downloadingInvoice, setDownloadingInvoice] = useState<Invoice>();
  const [view, updateView] = useState<ViewVariant>('search');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('dueDate');

  const [invoiceListAPI, invoiceListAPIResponse] = useLazyGetInvoiceListQuery();
  const [downloadInvoiceAPI, downloadInvoiceAPIResponse] =
    useDownloadOrderInvoiceMutation();

  enum PaymentCodes {
    All_Payments = '',
    Pending = 'P',
    PartiallyPaid = 'PP',
    Paid = 'PD',
    Cancelled = 'C',
    OverDue = 'OD',
    UnPaid = 'UD',
  }

  const getInvoiceStatus = (status, theme) => {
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

  const getTag = (mainText: string, background: string, color: string) => (
    <span
      style={{
        backgroundColor: background,
        borderColor: 'transparent',
        borderRadius: 5,
        color: color,
        fontSize: 11,
        padding: '3px 6px',
        ...theme.fontConfig.regular,
      }}
    >
      {mainText}
    </span>
  );

  const onCheckUnCheck = (item: Invoice) => {
    if (selectedOptions?.find((i) => i?.id === item?.id)) {
      setSelectedOptions((prevState) => {
        return [...(prevState?.filter((i) => i?.id !== item?.id) || [])];
      });
    } else {
      setSelectedOptions((prevState) => {
        return [...prevState, item];
      });
    }
  };

  const onCloseActionDrawer = () => {
    updateView('search');
    setSearchKey('');
    setSelectedOptions([]);
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        orderId: null,
        customerId: undefined,
        timetoken: '',
      })
    );
  };

  const onDownload = (selectedInvoice: Invoice) => {
    setDownloadingInvoice(selectedInvoice);
    downloadInvoiceAPI({
      workspaceId: workspaceId,
      body: {
        invoiceIds: [selectedInvoice?.id],
        downloadFormat: 'text/csv',
        includePayment: true,
        includeHeaders: true,
        startDate: '',
        endDate: '',
        downloadType: 'AIOCD',
      },
    });
  };

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const messageData = useMemo(() => {
    return selectedOptions.map((invoice) => {
      const { id, docNumber, dueDate, invoiceAmount } = invoice;

      return {
        id,
        docNumber,
        dueDate,
        invoiceAmount,
      };
    });
  }, [selectedOptions]);

  const renderTopSection = () => {
    switch (view) {
      case 'search':
        return (
          <div className="search">
            <div className="search_bar">
              <COMMS_SVGS.Search className="icon" />
              <input
                value={searchKey}
                onChange={(e) => setSearchKey(e?.target?.value)}
                placeholder={'Search by Invoice Number'}
                style={theme.fontConfig.regular}
              />
            </div>
          </div>
        );
      case 'review':
        return (
          <div>
            <div
              className="review"
              style={theme.fontConfig.semiBold}
              onClick={() => updateView('search')}
            >
              <COMMS_SVGS.RightArrow className="arrow" />
              Back
            </div>
            <div className="divider" />
          </div>
        );
      default:
        return null;
    }
  };

  const renderTable = () => {
    switch (view) {
      case 'search':
        return invoiceListAPIResponse?.isError ||
          invoiceListAPIResponse?.data?.invoices?.length === 0 ? (
          <span style={{ ...theme.fontConfig.regular, padding: 14 }}>
            No Invoices Found
          </span>
        ) : (
          <>
            <div className="divider" />
            <div style={{ paddingRight: 10 }}>
              <CustomHeader
                left={[]}
                right={['pagination']}
                pagination={{
                  startRecord: invoiceListAPIResponse?.data?.startRecord ?? 0,
                  endRecord: invoiceListAPIResponse?.data?.endRecord ?? 0,
                  totalRecords:
                    invoiceListAPIResponse?.data?.totalInvoices ?? 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(
                    invoiceListAPIResponse?.data?.totalInvoices / pageSize
                  ),
                  setPageSize: onSelectPage,
                  pageSize: pageSize,
                }}
              />
            </div>
            {invoiceListAPIResponse?.isFetching ? (
              <TableSkeleton columnCount={5} />
            ) : (
              <AllInclusiveTable
                columns={columns}
                data={getRowCellDataMap(listOptions ?? [])}
              />
            )}
          </>
        );
      case 'review':
        return (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(selectedOptions ?? [])}
          />
        );
      default:
        return null;
    }
  };

  const renderFooter = () => {
    switch (view) {
      case 'search':
        return (
          <div className="action-footer">
            <div className="action-bar">
              <span className="selected-text" style={theme.fontConfig.semiBold}>
                {`${selectedOptions.length} Invoices Selected`}
              </span>
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => updateView('review')}
              >
                Review and Send
                <COMMS_SVGS.RightArrow />
              </button>
            </div>
          </div>
        );
      case 'review':
        return (
          <div className="action-footer">
            <div className="action-bar">
              <span className="selected-text" style={theme.fontConfig.semiBold}>
                {`${selectedOptions.length} Selected`}
              </span>
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => {
                  publishMessage(MessageType.INVOICE_LIST, messageData);
                  onCloseActionDrawer();
                }}
              >
                Send Invoices
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    if (actionDrawer?.open) {
      const payload = {
        workspaceId: workspaceId,
        inviteId: customerId,
        pageNo: pageNo,
        pageSize: pageSize,
        sortDirection: sortDirection,
        sortBy: sortBy,
      };
      if (searchKey?.length) {
        invoiceListAPI({
          searchKey: searchKey,
          pageNo: 1,
          ...payload,
        });
      } else {
        invoiceListAPI(payload);
      }
    }
  }, [actionDrawer?.open, searchKey, pageNo, pageSize, sortBy, sortDirection]);

  useEffect(() => {
    if (invoiceListAPIResponse?.isSuccess && invoiceListAPIResponse?.data) {
      setListOptions(invoiceListAPIResponse?.data?.invoices);
    }
  }, [invoiceListAPIResponse]);

  useEffect(() => {
    if (
      downloadInvoiceAPIResponse?.isSuccess &&
      downloadInvoiceAPIResponse?.data
    ) {
      const blob = new Blob([downloadInvoiceAPIResponse?.data], {
        type: `text/csv`,
      });
      const filename = `${downloadingInvoice?.docNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadInvoiceAPIResponse]);

  const sendInvoiceColumnConfig = useAppSelector(
    getConfigByTableKey('chatActionSendInvoices')
  );

  const columnConfig =
    view === 'search'
      ? sendInvoiceColumnConfig
      : {
          ...sendInvoiceColumnConfig,
          invoiceNumber: {
            name: 'Invoice',
            field: 'NavigateLink',
            isCheckboxField: false,
          },
        };

  const getRowCellDataMap = (data: Invoice[]) => {
    return data.map((invoice, index) => {
      let isSelected = false;
      selectedOptions?.forEach((selectedInvoice) => {
        if (selectedInvoice?.id === invoice?.id) {
          isSelected = true;
        }
      });

      return {
        invoiceNumber: {
          title: invoice?.docNumber,
          image: (
            <span
              onClick={() => onCheckUnCheck(invoice)}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: 'pointer',
              }}
            >
              {isSelected ? (
                <COMMS_SVGS.CheckboxChecked
                  style={{ color: theme.secondary }}
                />
              ) : (
                <COMMS_SVGS.CheckboxUnchecked />
              )}
            </span>
          ),
          isHyperLink: true,
          navigate: () => {
            // onOpenDrawer(Number(product?.id));
          },
          textOverflowLimit: 50,
        },
        coNumber: !isEmpty(invoice?.erpOrderNmber)
          ? invoice?.erpOrderNmber
          : '-',
        status: getInvoiceStatus(invoice?.invoiceStatus, theme),
        dueDate: !isNull(invoice?.dueDate)
          ? moment(invoice?.dueDate).format('Do MMM, YYYY')
          : '-',
        invoiceAmount: getFormattedAmount(invoice?.invoiceAmount),
        amountPaid: getFormattedAmount(invoice?.paidAmount),
        paymentId: '-',
        action: (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {downloadInvoiceAPIResponse?.isLoading &&
            downloadingInvoice?.id === invoice?.id ? (
              <LoadingSpinner size={'small'} />
            ) : (
              <COMMS_SVGS.DownloadIconBlue
                style={{
                  cursor: 'pointer',
                }}
                width={20}
                onClick={() => onDownload(invoice)}
              />
            )}
          </div>
        ),
      };
    });
  };

  const checkboxData = {
    checkboxIcon:
      selectedOptions?.length > 0
        ? selectedOptions?.length ===
          invoiceListAPIResponse?.data?.invoices?.length
          ? COMMS_SVGS.CheckboxCheckedSVG
          : COMMS_SVGS.CheckboxNeutralSVG
        : COMMS_SVGS.CheckboxUncheckedSVG,
    handleCheckboxClick: () => {
      if (selectedOptions?.length !== 0) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions(listOptions);
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {},
    checkboxData
  );

  return (
    <Drawer
      open={actionDrawer?.open}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <div className="header">
        <div className="title">
          <span className="heading" style={theme.fontConfig.regular}>
            {actionDrawer?.type + ` to`}
          </span>
          <span className="sub-heading" style={theme.fontConfig.semiBold}>
            <Avatar size="x_mini" title={channelName} id={id} emoji={emojiId} />
            {` ${channelName}`}
          </span>
        </div>
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={onCloseActionDrawer}
          style={{ cursor: 'pointer' }}
        />
      </div>
      <div className="divider" />
      <div className="contents">
        {renderTopSection()}
        <div
          className="list"
          style={{
            paddingLeft: 0,
            paddingRight: 0,
            paddingTop: 14,
            paddingBottom: 14,
          }}
        >
          {renderTable()}
        </div>
        {selectedOptions.length > 0 && renderFooter()}
      </div>
    </Drawer>
    // <ChatDrawer
    //   isOpen={actionDrawer?.open}
    //   onCloseDrawer={onCloseInvoiceDrawer}
    //   search={{
    //     searchKey,
    //     onSearch: (text) => setSearchKey(text),
    //     placeholder: 'Search by invoice number',
    //     suggestions: [],
    //   }}
    //   headingText={actionDrawer?.type}
    //   list={listOptions}
    //   selectedOptions={selectedOptions}
    //   renderItem={(item, isSelected, isReview) => (
    //     <ChatActionInvoiceCard
    //       invoice={item}
    //       isSelected={isSelected}
    //       onCheckUnCheck={onCheckUnCheck}
    //       isReview={isReview}
    //     />
    //   )}
    //   publishMessage={() => {
    //     publishMessage(MessageType.INVOICE_LIST, messageData);
    //     onCloseInvoiceDrawer();
    //   }}
    //   isLoading={invoiceListAPIResponse?.isLoading}
    //   emptyStateMessage={'No invoices to list'}
    // />
  );
};
