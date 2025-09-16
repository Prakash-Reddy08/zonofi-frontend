import { Skeleton } from '@mui/material';
import { getFormattedAmount } from '@zonofi/common';
import {
  CustomerGroupListItem,
  CustomerSearchResponse,
  FolderItem,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { useGrowCustomerDetailsLedger } from './use-grow-customer-details-ledger';
import { GrowCustomerDetailsLedgerLifecycle } from './grow-customer-details-ledger-lifecycle';
import { AutoCompleteInput } from './components/grow-customer-details-autocomplete';
import { SegmentGroup } from '@zonofi/seller-design-system';
import { AccordionAutoCompleteInput } from './components/grow-customer-details-accordion-autocomplete';
import { JSX } from 'react/jsx-runtime';

export const GrowCustomerDetailsLedger: React.FC<{
  customerData: CustomerSearchResponse;
  isLoading: boolean;
  updateCustomerDetails: (key: string, val: any) => void;
  refreshCustomerData: () => void;
}> = ({
  customerData,
  isLoading,
  updateCustomerDetails,
  refreshCustomerData,
}) => {
  const {
    ledgerMap,
    infoMap,
    assignedInfoMap,
    isLoadingLedger,
    onSelectTeamMember,
  } = useGrowCustomerDetailsLedger({
    customerData,
    refreshCustomerData,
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
            <div>
              <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span">
                Segments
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
                <AccordionAutoCompleteInput
                  name={assignedInfoMap[0]?.name}
                  inputVal={assignedInfoMap[0]?.value}
                  onBlur={assignedInfoMap[0]?.onBlur}
                  onOpen={assignedInfoMap[0]?.onOpen}
                  options={assignedInfoMap[0]?.options}
                  isUpdatingVal={assignedInfoMap[0]?.isUpdatingVal}
                  isLoadingOptions={assignedInfoMap[0]?.isLoadingOptions}
                  folders={assignedInfoMap[0]?.folders || []}
                  groups={assignedInfoMap[0]?.groups || []}
                />
              )}
            </div>
            <div>
              <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span">
                Routes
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
                <AccordionAutoCompleteInput
                  name={assignedInfoMap[1]?.name}
                  inputVal={assignedInfoMap[1]?.value}
                  onBlur={assignedInfoMap[1]?.onBlur}
                  onOpen={assignedInfoMap[1]?.onOpen}
                  options={assignedInfoMap[1]?.options}
                  isUpdatingVal={assignedInfoMap[1]?.isUpdatingVal}
                  isLoadingOptions={assignedInfoMap[1]?.isLoadingOptions}
                  folders={assignedInfoMap[1]?.folders || []}
                  groups={assignedInfoMap[1]?.groups || []}
                />
              )}
            </div>
            <div>
              <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span">
                Team Members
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
                  name={assignedInfoMap[2]?.name}
                  inputVal={assignedInfoMap[2]?.value}
                  onBlur={assignedInfoMap[2]?.onBlur}
                  onOpen={assignedInfoMap[2]?.onOpen}
                  options={assignedInfoMap[2]?.options}
                  isUpdatingVal={assignedInfoMap[2]?.isUpdatingVal}
                  isLoadingOptions={assignedInfoMap[2]?.isLoadingOptions}
                />
              )}
            </div>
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
