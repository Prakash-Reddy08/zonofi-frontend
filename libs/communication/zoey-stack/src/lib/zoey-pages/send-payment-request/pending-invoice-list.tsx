import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  Invoice,
  InvoiceRequest,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  useGetAllInvoiceMutation,
  getConfigByTableKey,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  LoadingSpinner,
  PaymentStatusTag,
  TableSkeleton,
  ThemeContext,
  colors,
  getFormattedAmount,
  TexWithTruncate,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import './send-payment-request.scss';
import React, { useEffect, useState } from 'react';

interface PendingInvoiceListProps {
  onContinue?: (
    invoices: {
      id: string;
      docNumber: string;
      invoiceAmount: number;
      invoiceDate: string;
    }[]
  ) => void;
  invoiceIds?: string[];
  isReview?: boolean;
  searchKey?: string;
}

export const PendingInvoiceList: React.FC<PendingInvoiceListProps> = ({
  onContinue,
  invoiceIds,
  isReview = false,
  searchKey = '',
}) => {
  const { theme } = React.useContext(ThemeContext);

  const channel = useAppSelector(getCurrentChannel);
  const [fetch, response] = useGetAllInvoiceMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [selectedInvoices, setSelectedInvoices] = useState<Invoice[]>([]);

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
  ;

  useEffect(() => {
    const payload: InvoiceRequest = {
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      inviteId: channel?.customerId,
      invoiceStatus: 'P',
      body: { invoiceIds: invoiceIds },
    };
    if (searchKey) payload.searchKey = searchKey;
    fetch(payload);
  }, [searchKey]);

  const checkboxData = {
    checkboxIcon:
      selectedInvoices.length === 0
        ? COMMS_SVGS.CheckboxUncheckedSVG
        : selectedInvoices.length === response.data?.totalInvoices
        ? COMMS_SVGS.CheckboxCheckedSVG
        : COMMS_SVGS.CheckboxNeutralSVG,
    handleCheckboxClick: () => {
      if (selectedInvoices.length === 0) {
        setSelectedInvoices(response.data?.invoices);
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
    } else {
      setSelectedInvoices([...selectedInvoices, item]);
    }
  };

  const getRowCellDataMap = (data: Invoice[]) =>
    data.map((item) => {
      const isSelected = selectedInvoices.map((x) => x.id).includes(item.id);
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
              onClick={() => onCheckBoxPress(item)}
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
        action: (
          <div className="button-container">
            <button
              key={'accept'}
              style={{
                ...theme.fontConfig.semiBold,
              }}
              onClick={() => {
                onContinue &&
                  onContinue([
                    {
                      id: item?.id,
                      docNumber: item?.docNumber,
                      invoiceAmount: item?.invoiceAmount,
                      invoiceDate: item?.invoiceDate,
                    },
                  ]);
              }}
              className="comms-font-size-regular"
              disabled={false}
            >
              Send Request
            </button>
            <Icon
              type="fontisto"
              name={'angle-right'}
              color={'#4500FF'}
              size={20}
            />
          </div>
        ),
      };
    });

    console.log('data47', response?.data?.invoices, columnConfig)

  return response.isLoading ? (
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
            onClick={() =>
              onContinue &&
              onContinue(
                selectedInvoices.map(
                  ({ id, docNumber, invoiceAmount, invoiceDate }) => ({
                    id,
                    docNumber,
                    invoiceAmount,
                    invoiceDate,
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
