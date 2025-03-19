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
import { ReviewAcceptFormData } from '../interface';

interface SelectInvoiceProps {
  formData: ReviewAcceptFormData;
  onUpdateValue: (key: string, value: any) => void;
  selectedInvoices: Invoice[] | undefined;
  setSelectedInvoices: (val: Invoice[]) => void;
}

export const SelectInvoice: React.FC<SelectInvoiceProps> = ({
  formData,
  onUpdateValue,
  selectedInvoices,
  setSelectedInvoices,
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

  return (
    <div className="payment-details">
      <div className="payment-details-header">
        <span className="primary-font-semibold seller-font-size-medium">
          Select Invoice
        </span>
        <span className="primary-font-regular seller-font-size-regular">
          Link payment to outstanding invoices
        </span>
      </div>
      <div className="payment-details-body">
        <Autocomplete
          multiple
          disableCloseOnSelect
          onChange={(e, newVal) => setSelectedInvoices(newVal)}
          options={listInvoicesAPIResponse?.data?.invoices || []}
          onOpen={() => onOpenInvoiceDropdown('')}
          value={selectedInvoices}
          getOptionLabel={(option) => option?.docNumber}
          loading={listInvoicesAPIResponse?.isFetching}
          renderOption={(props, option, { selected }) => {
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
                    {selected ? (
                      <img src={SVGS.Checked} className="checkbox checked" />
                    ) : (
                      <img src={SVGS.CheckBox} className="checkbox" />
                    )}
                    <div className="text-container">
                      <span className="seller-font-size-regular doc-number">
                        {option?.docNumber}
                      </span>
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
                    <span className="seller-font-size-small">Outstanding:</span>
                    <span className="primary-font-semibold seller-font-size-regular">
                      4000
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
        <div className="payment-details-invoice-section">
          {selectedInvoices?.length !== 0 && (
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
                        {getFormattedAmount(invoice?.invoiceAmount)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="payment-details-invoice-section-summary  seller-font-size-small">
                  <span>Outstanding Amount: {getFormattedAmount(0)}</span>
                  <div className="dot" />
                  <span>Adjusted Amount: {getFormattedAmount(0)}</span>
                  <div className="dot" />
                  <span>Remaining Balance: {getFormattedAmount(0)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
