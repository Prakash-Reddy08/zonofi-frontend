import { getFormattedAmount } from '@zonofi/common';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  Invoice,
  InvoiceRequest,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  useGetAllInvoiceMutation,
  ColumnConfig,
  ListInputItemOptions,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  LoadingSpinner,
  PaymentStatusTag,
  ThemeContext,
  ToastType,
  TostMsg,
  colors,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';

interface PendingInvoiceListProps {
  onContinue?: (
    invoices: {
      id: string;
      docNumber: string;
      invoiceAmount: number;
      invoiceDate: string;
      inviteId: string;
    }[]
  ) => void;
  invoiceIds?: string[];
  isReview?: boolean;
  searchKey?: string;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  setSelectedInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>;
  selectedInvoices: Invoice[];
}

export const PendingInvoiceList: React.FC<PendingInvoiceListProps> = ({
  onContinue,
  invoiceIds,
  isReview = false,
  searchKey = '',
  setToastMsg,
  setSelectedInvoices,
  selectedInvoices,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const channel = useAppSelector(getCurrentChannel);
  const [fetch, response] = useGetAllInvoiceMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [downloadInvoice, downloadInvoiceResponse] =
    useDownloadOrderInvoiceMutation();
  const [pageNo, setPageNo] = useState(1);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(20);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(20);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleKeyEnter = () => {};

  const onDownload = (invoiceId: string) => {
    downloadInvoice({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: {
        invoiceIds: [invoiceId],
        downloadFormat: 'text/csv',
        includePayment: true,
        includeHeaders: true,
        startDate: '',
        endDate: '',
        downloadType: 'AIOCD',
      },
    });
  };

  useEffect(() => {
    const payload: InvoiceRequest = {
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      inviteId: channel?.customerId,
      invoiceStatus: 'UD',
      body: { docNumbers: invoiceIds },
    };
    if (searchKey) payload.searchKey = searchKey;
    fetch(payload);
  }, [searchKey]);

  const tableConfig: Record<string, ColumnConfig> = {
    invoiceNumber: {
      name: 'Invoice',
      field: 'checkboxText',
      isCheckboxField: !isReview,
    },
    coNumber: { name: 'CO Number' },
    status: { name: 'Status', isComponent: true },
    dueDate: { name: 'Due Date' },
    invoiceAmount: { name: 'Invoice Amount', alignment: 'flex-end' },
    actions: { name: '', alignment: 'center' },
  };

  const checkboxData = {
    checkboxIcon:
      selectedInvoices.length === 0
        ? SHARED_SVGS.CheckBoxDefault
        : selectedInvoices.length === response.data?.totalInvoices
        ? SHARED_SVGS.CheckBoxZonoBlue
        : SHARED_SVGS.ChechBoxGreySVG,
    handleCheckboxClick: () => {
      if (selectedInvoices.length === 0) {
        setSelectedInvoices(response.data?.invoices || []);
      } else {
        setSelectedInvoices([]);
      }
    },
  };

  const columns = useReactTableCell(
    tableConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const onCheckBoxPress = (item: Invoice) => {
    const selected = selectedInvoices.map((x) => x.id);
    if (selected.includes(item.id)) {
      const temp = selectedInvoices.filter((x) => x.id !== item.id);
      setSelectedInvoices(temp);
    } else {
      setSelectedInvoices([...selectedInvoices, item]);
    }
  };

  const getRowCellDataMap = (data: Invoice[]) =>
    data.map((item) => {
      const isSelected = selectedInvoices.map((x) => x.id).includes(item.id);
      return {
        invoiceNumber: {
          title: (
            <div>
              <div
                className="comms-font-size-medium"
                style={{
                  ...theme.fontConfig.regular,
                  color: theme.text.primary,
                }}
              >
                {item?.docNumber}
              </div>
              <div
                className="comms-font-size-regular"
                style={{
                  ...theme.fontConfig.regular,
                  color: colors.gray.primary,
                }}
              >
                {moment(item?.invoiceDate).format('Do MMM, YYYY')}
              </div>
            </div>
          ),
          image: !isReview ? (
            <span
              onClick={() => onCheckBoxPress(item)}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: 'pointer',
              }}
            >
              {isSelected ? (
                <img src={SHARED_SVGS.CheckBoxZonoBlue} alt="" />
              ) : (
                <img src={SHARED_SVGS.CheckBoxDefault} alt="" />
              )}
            </span>
          ) : null,
        },
        coNumber: !_.isEmpty(item?.erpOrderNmber) ? item?.erpOrderNmber : '-',
        status: <PaymentStatusTag status={item?.invoiceStatus} />,
        dueDate: moment(item?.dueDate).format('Do MMM, YYYY'),
        invoiceAmount: getFormattedAmount(item?.invoiceAmount),
        actions:
          downloadInvoiceResponse.isLoading &&
          downloadInvoiceResponse?.originalArgs?.body?.invoiceIds?.[0] ===
            item?.id ? (
            <LoadingSpinner color={theme.secondary} size={16} />
          ) : (
            <img
              src={SHARED_SVGS.DownloadBlue}
              alt=""
              onClick={() => onDownload(item?.id)}
            />
          ),
      };
    });

  useEffect(() => {
    if (downloadInvoiceResponse?.isSuccess && downloadInvoiceResponse?.data) {
      const blob = new Blob([downloadInvoiceResponse?.data], {
        type: `text/csv`,
      });
      const filename = `${downloadInvoiceResponse?.originalArgs?.body?.invoiceIds?.[0]}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadInvoiceResponse]);
  return response.isLoading ? (
    <div
      style={{
        height: '80vh',
        width: '100%',
      }}
    >
      <TableSkeleton columnCount={5} />
    </div>
  ) : response?.isError ? (
    <span
      className="comms-font-size-medium"
      style={{ ...theme.fontConfig.regular, padding: 16 }}
    >
      Something went wrong!
    </span>
  ) : response?.data?.invoices?.length === 0 ? (
    <span
      className="comms-font-size-medium"
      style={{ ...theme.fontConfig.regular, padding: 16 }}
    >
      No invoices available for this customer
    </span>
  ) : (
    <div className="pending-invoice-list">
      <div style={{ padding: '4px 20px' }}>
        <CustomHeader
          left={['heading']}
          right={['search', 'break', 'pagination']}
          filter={{
            listInputItemOptions: [],
            stringInputItemOptions: [],
          }}
          heading={{
            text: 'Invoices',
            fontSize: 14,
          }}
          subHeading={{
            text: 'Select invoices and send the payment request.',
            fontSize: 14,
          }}
          customHeight={50}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            showSearchCard: false,
            width: 278,
            onCancelSearch: () => dispatch(updateSearchKey('')),
            placeholderText: 'Search by customer name, Invoice Number',
          }}
        />
        <AppliedSmartFilterView />
      </div>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(response?.data?.invoices || []) || []}
        tableContainerStyles={{
          height: selectedInvoices.length === 0 ? '100%' : '90%',
        }}
      />
      {selectedInvoices.length !== 0 && (
        <footer>
          <div>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                color: theme.text.primary,
              }}
            >
              Payment Request for {selectedInvoices?.length} Invoices
            </span>
          </div>

          <button
            className="send-payment-request"
            style={{
              ...theme.fontConfig.semiBold,
              backgroundColor: theme.secondary,
            }}
            onClick={() => {
              if (!channel?.isLockedCustomer) {
                onContinue &&
                  onContinue(
                    selectedInvoices.map(
                      ({
                        id,
                        docNumber,
                        invoiceAmount,
                        invoiceDate,
                        inviteId,
                      }) => ({
                        id,
                        docNumber,
                        invoiceAmount,
                        invoiceDate,
                        inviteId,
                      })
                    )
                  );
              } else {
                setToastMsg({
                  toast: true,
                  toastType: ToastType.ERROR,
                  msg: `${channel?.channelName ?? 'customer'} is Locked`,
                  title: `Error`,
                });
              }
            }}
          >
            Continue
          </button>
        </footer>
      )}
    </div>
  );
};
