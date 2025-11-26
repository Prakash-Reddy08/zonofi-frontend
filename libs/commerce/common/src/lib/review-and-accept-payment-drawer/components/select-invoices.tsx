import { Autocomplete, Chip, TextField, Tooltip } from '@mui/material';
import {
  Invoice,
  InvoiceStatusEnum,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';
import { ReviewAcceptFormData, SelectedInvoices } from '../interface';
import InvoiceStatusTags from '../../invoice-status-tags/invoice-status-tags';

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
  const currentChannel = useAppSelector(getCurrentChannel);
  const isDisable = formData?.status === InvoiceStatusEnum.PAYMENT_PENDING;

  const [listInvoicesAPI, listInvoicesAPIResponse] =
    useLazyGetInvoiceListQuery();

  const onOpenInvoiceDropdown = (searchKey: string) => {
    listInvoicesAPI({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 20,
      sortBy: 'invoiceDate',
      sortDirection: 'DESC',
      inviteId: currentChannel?.customerId || formData?.inviteId,
      dispatchFilter: false,
      ...(searchKey?.length !== 0 ? { searchKey: searchKey } : {}),
    });
  };

  const onSelectAnInvoice = (
    listOfInvoices: Invoice[] | SelectedInvoices[]
  ) => {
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

  const onDeleteInvoice = (option: SelectedInvoices) => {
    onSelectAnInvoice(
      // @ts-ignore
      selectedInvoices?.filter((item) => item?.id !== option?.id)
    );
  };

  useEffect(() => {
    if (formData?.amountPaid) {
      onSelectAnInvoice(selectedInvoices || []);
    }
  }, [formData?.amountPaid]);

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
            ChipProps={{
              onDelete: () => {},
              deleteIcon: <></>,
              sx: {
                backgroundColor: '#e5e5e5',
                color: 'black',
                borderRadius: '6px',
                fontSize: '14px',
              },
            }}
            onChange={(e, newVal, reason, detail) => {
              if (reason === 'removeOption') {
                // Handle removal when clicking the delete button on a chip
                const removedItem = detail?.option;
                onSelectAnInvoice(
                  // @ts-ignore
                  selectedInvoices?.filter(
                    (item) => item?.id !== removedItem?.id
                  )
                );
              } else {
                // Handle selection and deselection from the dropdown
                const alreadySelected = selectedInvoices?.find(
                  (item) => item?.id === newVal[newVal.length - 1]?.id
                );

                if (alreadySelected) {
                  onSelectAnInvoice(
                    // @ts-ignore
                    selectedInvoices?.filter(
                      (item) => item?.id !== alreadySelected?.id
                    )
                  );
                } else {
                  onSelectAnInvoice(newVal);
                }
              }
            }}
            options={
              listInvoicesAPIResponse?.data?.invoices?.filter(
                (option) =>
                  option?.invoiceStatus !== InvoiceStatusEnum.PAID &&
                  option?.invoiceStatus !== InvoiceStatusEnum.CANCELLED
              ) || []
            }
            onOpen={() => onOpenInvoiceDropdown('')}
            value={selectedInvoices}
            getOptionLabel={(option) => option?.docNumber}
            loading={listInvoicesAPIResponse?.isFetching}
            renderOption={(props, option) => {
              const isSelected = selectedInvoices?.some(
                (item) => item?.id === option?.id
              );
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
                      {isSelected ? (
                        <img src={SVGS.Checked} className="checkbox" alt="" />
                      ) : (
                        <img
                          src={SVGS.DefaultCheck}
                          className="checkbox"
                          alt=""
                        />
                      )}

                      <div className="text-container">
                        <div className="main-text">
                          <span className="seller-font-size-regular doc-number">
                            {option?.docNumber}
                          </span>
                          <InvoiceStatusTags
                            invoiceStatus={option?.invoiceStatus}
                          />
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
                        {getFormattedAmount(option?.invoiceAmount, true)}
                      </span>
                      <div className="dot" />
                      <span className="seller-font-size-small">
                        Outstanding:
                      </span>
                      <span className="primary-font-semibold seller-font-size-regular">
                        {getFormattedAmount(
                          option?.invoiceAmount - option?.paidAmount,
                          true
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
                placeholder={
                  selectedInvoices && selectedInvoices?.length > 0
                    ? ''
                    : 'Select'
                }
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
                className="primary-font-regular"
              />
            )}
            disabled={isDisable}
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
                  <img src={SVGS.Invoice} alt="" />
                  <div className="payment-details-invoice-section-invoice-container">
                    <div className="payment-details-invoice-section-invoice-details">
                      <span className="font-primary-semibold seller-font-size-regular">
                        {invoice?.docNumber}
                      </span>
                      <InvoiceStatusTags
                        invoiceStatus={invoice?.invoiceStatus}
                      />
                    </div>
                    <div className="payment-details-invoice-section-invoice-info seller-font-size-regular">
                      <span>
                        Due: {moment(invoice?.dueDate).format('DD MMM YYYY')}
                      </span>
                      <div className="dot" />
                      <span>
                        Invoice Value:{' '}
                        <span>
                          {getFormattedAmount(invoice?.invoiceAmount, true)}
                        </span>
                      </span>
                    </div>
                  </div>
                  <Tooltip
                    arrow
                    title="Remove Invoice"
                    placement="top-end"
                    slotProps={{
                      popper: {
                        modifiers: [
                          {
                            name: 'offset',
                            options: {
                              offset: [0, -5],
                            },
                          },
                        ],
                      },
                    }}
                  >
                    <img
                      src={SVGS.RemoveIcon}
                      className="payment-details-invoice-section-invoice-remove-icon"
                      onClick={() => onDeleteInvoice(invoice)}
                    />
                  </Tooltip>
                </div>
                {false && (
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
