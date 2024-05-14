import { COMMS_SVGS } from '@zonofi/communication-components';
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
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  LoadingSpinner,
  PaymentStatusTag,
  ThemeContext,
  colors,
  TexWithTruncate,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import './send-payment-request.scss';
import React, { useEffect, useState } from 'react';
import { paymentRequestSuccess } from './chat-action-send-payment-request';
import { getFormattedAmount } from '@zonofi/common';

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

  const channel = useAppSelector(getCurrentChannel);
  const [fetchSomeInvoicesAPI, fetchSomeInvoicesAPIResponse] =
    useGetAllInvoiceMutation();
  const [fetchAllInvoicesAPI, fetchAllInvoicesAPIResponse] =
    useLazyGetInvoiceListQuery();
  const [response, setResponse] = useState({});

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [selectedInvoices, setSelectedInvoices] = useState<Invoice[]>([]);
  const activeZoAIMessageData = useAppSelector(getActiveZoAIMessageData);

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

  const fetchAllInvoices = () => {
    fetchAllInvoicesAPI({
      endDate: `${moment(new Date(), 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      pageNo: 1,
      pageSize: 20,
      sortBy: 'createdDate',
      sortDirection: 'DESC',
      workspaceId: workspaceId,
      invoiceStatus: 'UP',
    });
  };
  useEffect(() => {
    if (fetchAllInvoicesAPIResponse.isSuccess) {
      setResponse(fetchAllInvoicesAPIResponse);
    } else {
      setResponse(fetchSomeInvoicesAPIResponse);
    }
  }, [fetchSomeInvoicesAPI, fetchAllInvoicesAPIResponse]);
  useEffect(() => {
    const payload: InvoiceRequest = {
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      // inviteId: channel?.customerId,
      invoiceStatus: 'UP',
      body: { invoiceIds: activeZoAIMessageData?.entityId || [] },
    };
    if (searchKey) payload.searchKey = searchKey;
    if (activeZoAIMessageData?.entityId?.length > 0) {
      fetchSomeInvoicesAPI(payload);
    } else {
      fetchAllInvoices();
    }
  }, [searchKey]);

  const checkboxData = {
    checkboxIcon:
      selectedInvoices.length === 0
        ? COMMS_SVGS.CheckboxUncheckedSVG
        : //@ts-ignore
        selectedInvoices.length === response.data?.totalInvoices
        ? COMMS_SVGS.CheckboxCheckedSVG
        : COMMS_SVGS.CheckboxNeutralSVG,
    handleCheckboxClick: () => {
      if (selectedInvoices.length === 0) {
        // setSelectedInvoices(response.data?.invoices);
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
        invoiceAmount: getFormattedAmount(item?.invoiceAmount),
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
                  onContinue([
                    {
                      id: item?.id,
                      docNumber: item?.docNumber,
                      invoiceAmount: item?.invoiceAmount,
                      invoiceDate: item?.invoiceDate,
                      inviteId: item?.inviteId,
                    },
                  ]);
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

  return fetchAllInvoicesAPIResponse?.isLoading ||
    fetchSomeInvoicesAPIResponse.isLoading ? (
    <div
      style={{
        height: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
      }}
    >
      <LoadingSpinner />
    </div>
  ) : //@ts-ignore
  response?.data?.invoices?.length === 0 ? (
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
        //@ts-ignore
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
                  }) => ({
                    id,
                    docNumber,
                    invoiceAmount,
                    invoiceDate,
                    inviteId,
                  })
                )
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
