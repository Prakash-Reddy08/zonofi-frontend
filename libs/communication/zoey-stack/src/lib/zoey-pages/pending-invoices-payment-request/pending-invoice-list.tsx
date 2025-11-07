import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import {
  Invoice,
  InvoiceRequest,
  getActiveZoAIMessageData,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetAllInvoiceMutation,
  useLazyGetInvoiceListQuery,
  ColumnConfig,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  LoadingSpinner,
  PaymentStatusTag,
  ThemeContext,
  colors,
  TexWithTruncate,
  TableSkeleton,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import './send-payment-request.scss';
import React, { useEffect, useState } from 'react';
import { paymentRequestSuccess } from './pending-invoices-payment-request';
import { getFormattedAmount } from '@zonofi/common';

interface PendingInvoiceListProps {
  onContinue?: (
    invoices: {
      id: string;
      docNumber: string;
      invoiceAmount: number;
      invoiceDate: string;
      inviteId: string;
      customerName: string;
    }[],
    isBulkRequest: boolean
  ) => void;
  invoiceIds?: string[];
  isReview?: boolean;
  searchKey?: string;
  setSelectedCustomers: React.Dispatch<React.SetStateAction<string[]>>;
  setSelectedId: React.Dispatch<React.SetStateAction<string>>;
  selectedId: string;
  paymentRequestSuccess: paymentRequestSuccess[];
  setPaymentRequestSuccess: React.Dispatch<
    React.SetStateAction<paymentRequestSuccess[]>
  >;
}

export const PendingInvoiceList: React.FC<PendingInvoiceListProps> = ({
  onContinue,
  invoiceIds,
  isReview = false,
  searchKey = '',
  setSelectedCustomers,
  setSelectedId,
  selectedId,
  paymentRequestSuccess,
  setPaymentRequestSuccess,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const [fetchAllInvoicesAPI, fetchAllInvoicesAPIResponse] =
    useGetAllInvoiceMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [selectedInvoices, setSelectedInvoices] = useState<Invoice[]>([]);
  const activeZoAIMessageData = useAppSelector(getActiveZoAIMessageData);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMoreInvoices, setHasMoreInvoices] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const PAGE_SIZE = 10;

  const [invoiceData, setInvoiceData] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const columnConfig: Record<string, ColumnConfig> = {
    invoiceWithDate: {
      name: 'Invoice & Date',
      field: 'checkboxText',
      isCheckboxField: true,
    },
    orderNumber: {
      name: 'Order Number',
    },
    status: {
      name: 'Status',
    },
    customerName: {
      name: 'Customer',
      field: 'avatarNameStatus',
    },
    dueDate: {
      name: 'Due Date',
      sortField: 'dueDate',
    },
    invoiceAmount: {
      name: 'Invoice Amount',
      alignment: 'flex-end',
      sortField: 'invoiceAmount',
    },
    action: {
      name: '',
      alignment: 'center',
    },
  };

  useEffect(() => {
    setCurrentPage(1);
    setHasMoreInvoices(true);
    setInvoiceData([]);
    setIsLoading(true);

    fetchInvoices(1);
  }, [searchKey]);

  const fetchInvoices = async (pageNo: number) => {
    setIsLoading(true);
    const params = {
      endDate: `${moment(new Date(), 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      pageNo,
      pageSize: PAGE_SIZE,
      sortBy: 'createdDate',
      sortDirection: 'DESC',
      workspaceId: workspaceId,
      invoiceStatus: 'UD',
    };

    if (searchKey?.length > 0) {
      Object.assign(params, { searchKey });
    }

    const response = await fetchAllInvoicesAPI(params);

    if ('data' in response) {
      if (pageNo === 1) {
        // Replace data for first page
        setInvoiceData(response.data?.invoices || []);
      } else {
        // Append data for subsequent pages
        setInvoiceData((prevData) => [
          ...prevData,
          ...(response.data?.invoices || []),
        ]);
      }

      if (response.data?.invoices?.length < PAGE_SIZE) {
        setHasMoreInvoices(false);
      }
    }

    setIsLoading(false);
  };

  const handleLoadMore = async () => {
    if (isLoadingMore || !hasMoreInvoices) return;

    setIsLoadingMore(true);
    const nextPage = currentPage + 1;

    try {
      await fetchInvoices(nextPage);
      setCurrentPage(nextPage);
    } catch (error) {
      console.error('Error loading more invoices:', error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const checkboxData = {
    checkboxIcon:
      selectedInvoices.length > 0
        ? selectedInvoices.length === invoiceData.length
          ? COMMS_SVGS.CheckboxCheckedSVG
          : COMMS_SVGS.CheckboxNeutralSVG
        : COMMS_SVGS.CheckboxUncheckedSVG,
    handleCheckboxClick: () => {
      if (selectedInvoices.length === 0 && invoiceData.length > 0) {
        setSelectedInvoices(invoiceData);
      } else {
        setSelectedInvoices([]);
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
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
      setSelectedCustomers((prevState) => {
        const filterdCustomers = prevState?.filter((x) => x !== item?.inviteId);
        return filterdCustomers;
      });
    } else {
      setSelectedInvoices([item, ...selectedInvoices]);
      setSelectedCustomers((prevState) => {
        return [...prevState, item?.inviteId];
      });
    }
  };

  const getRowCellDataMap = (data: Invoice[]) =>
    data.map((item) => {
      const isSelected = selectedInvoices.map((x) => x.id).includes(item.id);
      let isButtonDisable =
        selectedInvoices?.length > 0 && selectedInvoices[0].id === item?.id
          ? false
          : true;
      if (selectedInvoices?.length > 1) isButtonDisable = true;
      const isPayentRequestSuccess =
        paymentRequestSuccess &&
        paymentRequestSuccess?.some((x) => x?.id === item?.id && x?.success);
      return {
        invoiceWithDate: {
          title: (
            <div>
              <div
                className="comms-font-size-medium"
                style={{
                  ...theme.fontConfig.regular,
                  color: theme.text.primary,
                }}
              >
                <TexWithTruncate
                  title={item?.docNumber ?? '-'}
                  truncateValue={15}
                />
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
              onClick={() => !isPayentRequestSuccess && onCheckBoxPress(item)}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: isPayentRequestSuccess ? 'auto' : 'pointer',
              }}
            >
              {isPayentRequestSuccess ? (
                <COMMS_SVGS.CheckboxChecked style={{ color: '#999' }} />
              ) : isSelected ? (
                <COMMS_SVGS.CheckboxChecked
                  style={{ color: theme.secondary }}
                />
              ) : (
                <COMMS_SVGS.CheckboxUnchecked />
              )}
            </span>
          ) : null,
        },
        orderNumber: !_.isEmpty(item?.erpOrderNmber)
          ? item?.erpOrderNmber
          : '-',
        status: <PaymentStatusTag status={item?.invoiceStatus} />,
        customerName: {
          companyName: item?.customerName,
          profilePic: '',
          status: '',
          isHyperLink: false,
          onClick: () => {},
          textOverflowLimit: 25,
        },
        dueDate: moment(item?.dueDate).format('Do MMM, YYYY'),
        invoiceAmount: getFormattedAmount(item?.invoiceAmount, true),
        action: isPayentRequestSuccess ? (
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <p
              style={{
                ...theme.fontConfig.semiBold,
              }}
              className="request-sent-text"
            >
              Request Sent
            </p>
            <Icon
              type="material-community"
              name={'check-decagram'}
              color={'#2ABB7F'}
              size={25}
            />
          </div>
        ) : (
          <div
            className={
              isButtonDisable ? 'disable-button-container' : 'button-container'
            }
          >
            <button
              key={'accept'}
              style={{
                ...theme.fontConfig.semiBold,
              }}
              onClick={() => {
                setSelectedId(item?.id);

                setPaymentRequestSuccess([
                  ...paymentRequestSuccess,
                  { id: item?.id, success: false },
                ]);
                onContinue &&
                  onContinue(
                    [
                      {
                        id: item?.id,
                        docNumber: item?.docNumber,
                        invoiceAmount: item?.invoiceAmount - item?.paidAmount,
                        invoiceDate: item?.invoiceDate,
                        inviteId: item?.inviteId,
                        customerName: item?.customerName,
                      },
                    ],
                    false
                  );
              }}
              className="comms-font-size-regular"
              disabled={isButtonDisable}
            >
              Send Request
            </button>
            <Icon
              type="fontisto"
              name={'angle-right'}
              color={isButtonDisable ? '#999' : '#4500FF'}
              size={20}
            />
          </div>
        ),
      };
    });

  return isLoading && invoiceData.length === 0 ? (
    <TableSkeleton columnCount={5} />
  ) : invoiceData.length === 0 ? (
    <span
      className="comms-font-size-medium"
      style={{ ...theme.fontConfig.regular, padding: 16 }}
    >
      No invoices available for this customer
    </span>
  ) : (
    <div className="pending-invoice-list">
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(invoiceData) || []}
        tableContainerStyles={{
          height: selectedInvoices.length === 0 ? '100%' : 'calc(100% - 60px)',
        }}
      />

      {hasMoreInvoices && (
        <div
          className="load-more-container"
          style={{
            marginBottom: selectedInvoices.length > 0 ? '10px' : '20px',
          }}
        >
          <button
            className="load-more-button"
            onClick={handleLoadMore}
            disabled={isLoadingMore}
            style={{
              ...theme.fontConfig.medium,
              color: theme.secondary,
              borderColor: theme.secondary,
            }}
          >
            {isLoadingMore ? (
              <LoadingSpinner size="small" color={theme.secondary} />
            ) : (
              'Load More'
            )}
          </button>
        </div>
      )}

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
            onClick={() =>
              onContinue &&
              onContinue(
                selectedInvoices.map(
                  ({
                    id,
                    docNumber,
                    invoiceAmount,
                    invoiceDate,
                    inviteId,
                    customerName,
                  }) => ({
                    id,
                    docNumber,
                    invoiceAmount,
                    invoiceDate,
                    inviteId,
                    customerName,
                  })
                ),
                selectedInvoices?.length === 1 ? false : true
              )
            }
          >
            Continue
          </button>
        </footer>
      )}
    </div>
  );
};
