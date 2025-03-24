import { Autocomplete, TextField } from '@mui/material';
import {
  Invoice,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';
import { ReviewAcceptFormData, SelectedInvoices } from '../interface';

interface SelectInvoiceProps {
  formData: ReviewAcceptFormData;
  onUpdateValue: (key: string, value: any) => void;
  selectedInvoices: SelectedInvoices[] | undefined;
  setSelectedInvoices: (val: SelectedInvoices[]) => void;
  viewMode: boolean;
}

export const SelectInvoice: React.FC<SelectInvoiceProps> = ({
  formData,
  onUpdateValue,
  selectedInvoices,
  setSelectedInvoices,
  viewMode,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [listInvoicesAPI, listInvoicesAPIResponse] =
    useLazyGetInvoiceListQuery();

  const onOpenInvoiceDropdown = (searchKey: string) => {
    listInvoicesAPI({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
      sortDirection: 'ASC',
      inviteId: '30b4b373-7f5b-4b1c-ad64-37c044153b37',
      dispatchFilter: false,
      ...(searchKey?.length !== 0 ? { searchKey: searchKey } : {}),
    });
  };

  const onSelectAnInvoice = (listOfInvoices: Invoice[]) => {
    let tempPaymentAmount = formData?.amountPaid;
    let temp = listOfInvoices?.map((invoice) => {
      let outstandingAmount = invoice?.invoiceAmount - invoice?.paidAmount;
      let remainingAmount = 0;
      let adjustedAmount = 0;
      if (tempPaymentAmount === 0) {
        adjustedAmount = 0;
        remainingAmount = outstandingAmount;
      } else if (outstandingAmount <= tempPaymentAmount) {
        remainingAmount = 0;
        adjustedAmount = outstandingAmount - remainingAmount;
        tempPaymentAmount = tempPaymentAmount - adjustedAmount;
      } else if (outstandingAmount > tempPaymentAmount) {
        remainingAmount = outstandingAmount - tempPaymentAmount;
        adjustedAmount = outstandingAmount - remainingAmount;
        tempPaymentAmount = tempPaymentAmount - adjustedAmount;
      }
      return {
        ...invoice,
        outstandingAmount,
        remainingAmount,
        adjustedAmount,
      };
    });
    setSelectedInvoices([...temp]);
  };

  return (
    <div className="payment-details">
      <div className="payment-details-header">
        {viewMode ? (
          <span className="primary-font-semibold seller-font-size-medium">
            Mapped Invoices ({selectedInvoices?.length})
          </span>
        ) : (
          <>
            <span className="primary-font-semibold seller-font-size-medium">
              Select Invoice
            </span>
            <span className="primary-font-regular seller-font-size-regular">
              Link payment to outstanding invoices
            </span>
          </>
        )}
      </div>
      <div className="payment-details-body">
        {viewMode && selectedInvoices?.length === 0 && (
          <span className="seller-font-size-regular primary-font-regular">
            No invoices mapped
          </span>
        )}
        {!viewMode && (
          <Autocomplete
            multiple
            disableCloseOnSelect
            onChange={(e, newVal) => onSelectAnInvoice(newVal)}
            options={
              listInvoicesAPIResponse?.data?.invoices?.filter(
                (option) =>
                  !selectedInvoices?.some(
                    (selected) => selected.id === option.id
                  )
              ) || []
            }
            onOpen={() => onOpenInvoiceDropdown('')}
            value={selectedInvoices}
            getOptionLabel={(option) => option?.docNumber}
            loading={listInvoicesAPIResponse?.isFetching}
            renderOption={(props, option, { selected }) => {
              console.log('selected: ', selected);
              return (
                <li
                  {...props}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    padding: 15,
                    cursor: 'pointer',
                  }}
                >
                  <div className="payment-details-body-content primary-font-regular">
                    <div className="left-section">
                      
                        <img src={SVGS.CheckBox} className="checkbox" alt=''/>
                      
                      <div className="text-container">
                        <div className="main-text">
                          <span className="seller-font-size-regular doc-number">
                            {option?.docNumber}
                          </span>
                          {option?.invoiceStatus === 'PP' ? (
                            <PartiallyPaidTag />
                          ) : option?.invoiceStatus === 'PD' ? (
                            <PendingTag />
                          ) : (
                            <PaidTag/>
                          )}
                        </div>
                        <span className="seller-font-size-small">
                          {moment(option?.dueDate).format('DD MMM YYYY')}
                        </span>
                      </div>
                    </div>
                    <div className="right-section">
                      <span className="seller-font-size-small">
                        Invoice Value:
                      </span>
                      <span className="primary-font-semibold seller-font-size-regular">
                        {getFormattedAmount(option?.invoiceAmount)}
                      </span>
                      <div className="dot" />
                      <span className="seller-font-size-small">
                        Outstanding:
                      </span>
                      <span className="primary-font-semibold seller-font-size-regular">
                        {getFormattedAmount(
                          option?.invoiceAmount - option?.paidAmount
                        )}
                      </span>
                    </div>
                  </div>
                </li>
              );
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                onChange={(e) => onOpenInvoiceDropdown(e?.target?.value)}
                label={'Select'}
                inputProps={{
                  ...params.inputProps,
                  style: { fontSize: 14 },
                }}
                InputLabelProps={{
                  ...params.InputLabelProps,
                  style: {
                    fontSize: 14,
                  },
                }}
                InputProps={{
                  ...params.InputProps,
                  sx: { borderRadius: '10px' },
                }}
              />
            )}
          />
        )}
        <div className="payment-details-invoice-section">
          {!viewMode && selectedInvoices?.length !== 0 && (
            <span className="seller-font-size-regular primary-font-regular">
              {selectedInvoices?.length} Invoices selected
            </span>
          )}
          {selectedInvoices?.map((invoice) => {
            return (
              <div className="payment-details-invoice-section-item seller-font-size-regular primary-font-regular">
                <div className="payment-details-invoice-section-invoice">
                  <img src={SVGS.Invoice} />
                  <div>
                    <span className="font-primary-semibold seller-font-size-regular">
                      {invoice?.docNumber}
                    </span>
                    <div className="payment-details-invoice-section-invoice-info seller-font-size-regular">
                      <span>
                        Due: {moment(invoice?.dueDate).format('DD MMM YYYY')}
                      </span>
                      <div className="dot" />
                      <span>
                        Invoice Value:{' '}
                        <span>
                          {getFormattedAmount(invoice?.invoiceAmount)}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                {!viewMode && (
                  <div className="payment-details-invoice-section-summary  seller-font-size-small">
                    <span>
                      Outstanding Amount:{' '}
                      <span className="outstanding-amount">
                        {getFormattedAmount(invoice?.outstandingAmount)}
                      </span>
                    </span>
                    <div className="dot" />
                    <span>
                      Adjusted Amount:{' '}
                      <span className="adjusted-amount">
                        {getFormattedAmount(invoice?.adjustedAmount)}
                      </span>
                    </span>
                    <div className="dot" />
                    <span>
                      Remaining Balance:{' '}
                      <span className="remaining-amount">
                        {getFormattedAmount(invoice?.remainingAmount)}
                      </span>
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const styles = {
  partiallyPaid: {
    padding: '2px 4px',
    borderRadius: '4px',
    backgroundColor: '#FFEBC2',
    color: '#734D00',
  },
  pending: {
    padding: '2px 4px',
    borderRadius: '4px',
    backgroundColor: '#FCEBE7',
    color: '#631805',
  },
  paid: {
    padding: '2px 4px',
    borderRadius: '4px',
    backgroundColor: 'rgba(100, 230, 186, 0.1)',
    color: 'rgb(0, 193, 127)'
  }
};

const PendingTag: React.FC = () => {
  return <span style={{ ...styles.pending }}>Pending</span>;
};

const PartiallyPaidTag: React.FC = () => {
  return <span style={{ ...styles.partiallyPaid }}>Partially Paid</span>;
};

const PaidTag: React.FC = () => {
  return <span style={{ ...styles.paid }}>Paid</span>
}
