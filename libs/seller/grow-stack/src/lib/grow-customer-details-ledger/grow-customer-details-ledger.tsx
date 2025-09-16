import { Skeleton } from '@mui/material';
import { getFormattedAmount } from '@zonofi/common';
import { CustomerSearchResponse } from '@zonofi/seller-rtk-store';
import React from 'react';
import { useGrowCustomerDetailsLedger } from './use-grow-customer-details-ledger';
import { GrowCustomerDetailsLedgerLifecycle } from './grow-customer-details-ledger-lifecycle';
import { AutoCompleteInput } from './grow-customer-details-autocomplete';

export const GrowCustomerDetailsLedger: React.FC<{
  customerData: CustomerSearchResponse;
  isLoading: boolean;
  updateCustomerDetails: (key: string, val: any) => void;
}> = ({ customerData, isLoading, updateCustomerDetails }) => {
  const { ledgerMap, infoMap, assignedInfoMap, isLoadingLedger } =
    useGrowCustomerDetailsLedger({
      customerData,
    });

  return (
    <div className="grow-customer-details-container grow-customer-details-ledger">
      <div className="grow-customer-details-ledger-details primary-font-semibold">
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-regular grow-customer-details-grey-color">
            Credit Limit
          </span>
          {isLoading ? (
            <Skeleton animation="wave" variant="text" width={50} height={18} />
          ) : (
            <span className="seller-font-size-subheading">
              {getFormattedAmount(ledgerMap?.credit ?? 0)}
            </span>
          )}
        </div>
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-regular grow-customer-details-grey-color">
            Opening Balance
          </span>
          {isLoadingLedger ? (
            <Skeleton animation="wave" variant="text" width={50} height={18} />
          ) : (
            <span className="seller-font-size-subheading">
              {getFormattedAmount(ledgerMap?.openingBal ?? 0)}
            </span>
          )}
        </div>
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-regular grow-customer-details-grey-color">
            {ledgerMap?.outStandingBalance && ledgerMap?.outStandingBalance > 0
              ? 'To Receive'
              : 'To Pay'}
          </span>
          {isLoadingLedger ? (
            <Skeleton animation="wave" variant="text" width={50} height={18} />
          ) : (
            <span
              className={`seller-font-size-subheading ${
                ledgerMap?.outStandingBalance &&
                ledgerMap?.outStandingBalance > 0
                  ? 'grow-customer-details-receive'
                  : 'grow-customer-details-pay'
              }`}
            >
              {getFormattedAmount(
                Math.abs(ledgerMap?.outStandingBalance ?? 0) ?? 0
              )}
            </span>
          )}
        </div>
      </div>
      <div className="grow-customer-details-info">
        <span className="seller-font-size-regular primary-font-semibold grow-customer-details-grey-color grow-customer-details-upper-case">
          Customer Details
        </span>
        <div className="grow-customer-details-divider" />
        <div className="grow-customer-details-ledger-details-row">
          <div className="grow-customer-details-info-column">
            {infoMap?.map((i) => {
              return (
                <div>
                  <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span">
                    {i?.label}
                  </span>
                  {isLoading ? (
                    <Skeleton
                      animation="wave"
                      variant="text"
                      width={170}
                      height={16}
                      sx={{ padding: '3px 0' }}
                    />
                  ) : (
                    <input
                      name={i?.name}
                      value={i?.value}
                      disabled={i?.disable}
                      className="primary-font-regular seller-font-size-regular grow-customer-details-info-column-input"
                      onChange={(e) =>
                        updateCustomerDetails(i?.name, e?.target?.value)
                      }
                    />
                  )}
                </div>
              );
            })}
          </div>
          <div className="grow-customer-details-info-column">
            {assignedInfoMap?.map((i) => {
              return (
                <div>
                  <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span">
                    {i?.label}
                  </span>
                  {isLoading ? (
                    <Skeleton
                      animation="wave"
                      variant="text"
                      width={170}
                      height={16}
                      sx={{ padding: '3px 0' }}
                    />
                  ) : (
                    <AutoCompleteInput
                      name={i?.name}
                      inputVal={i?.value}
                      isLoading={i?.isLoading}
                      onBlur={() => {}}
                      onOpen={i?.onOpen}
                      options={i?.options}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grow-customer-details-info">
        <span className="seller-font-size-regular primary-font-semibold grow-customer-details-grey-color grow-customer-details-upper-case">
          Customer Lifecycle Group
        </span>
        <div className="grow-customer-details-divider" />
        <GrowCustomerDetailsLedgerLifecycle customerData={customerData} />
      </div>
    </div>
  );
};
