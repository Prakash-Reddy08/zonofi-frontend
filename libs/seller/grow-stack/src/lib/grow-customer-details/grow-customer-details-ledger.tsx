import { Skeleton } from '@mui/material';
import { getFormattedAmount } from '@zonofi/common';
import {
  CustomerSearchResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetLedgerTrailBalanceSummaryQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export const GrowCustomerDetailsLedger: React.FC<{
  customerData: CustomerSearchResponse;
  isLoading: boolean;
}> = ({ customerData, isLoading }) => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchLedgerSummaryAPI, fetchLedgerSummaryAPIResponse] =
    useLazyGetLedgerTrailBalanceSummaryQuery();

  const isLoadingLedger = useMemo(
    () =>
      fetchLedgerSummaryAPIResponse?.isLoading ||
      fetchLedgerSummaryAPIResponse?.isFetching,
    [fetchLedgerSummaryAPIResponse]
  );

  const infoMap = useMemo(
    () => [
      {
        label: 'Contact Name',
        value: customerData?.name || '-',
      },
      {
        label: 'Phone No.',
        value:
          (customerData?.invite?.phone &&
            `+91 ${customerData?.invite?.phone?.slice(3)}`) ||
          '-',
      },
      {
        label: 'Email ID',
        value: customerData?.email || '-',
      },
    ],
    [customerData]
  );

  const ledgerMap = useMemo(() => {
    return {
      credit: customerData?.grossCreditLimit,
      openingBal: fetchLedgerSummaryAPIResponse?.data?.openingBalance,
      outStandingBalance: fetchLedgerSummaryAPIResponse?.data?.netBalance,
    };
  }, []);

  useEffect(() => {
    fetchLedgerSummaryAPI({
      inviteId: customerId || '',
      startDate: '',
      endDate: '',
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  return (
    <div className="grow-customer-details-container grow-customer-details-ledger">
      <div className="grow-customer-details-ledger-details primary-font-semibold">
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-small grow-customer-details-grey-color">
            Credit Limit
          </span>
          {isLoading ? (
            <Skeleton animation="wave" variant="text" width={50} height={18} />
          ) : (
            <span>{getFormattedAmount(ledgerMap?.credit ?? 0)}</span>
          )}
        </div>
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-small grow-customer-details-grey-color">
            Opening Balance
          </span>
          {isLoadingLedger ? (
            <Skeleton animation="wave" variant="text" width={50} height={18} />
          ) : (
            <span>{getFormattedAmount(ledgerMap?.openingBal ?? 0)}</span>
          )}
        </div>
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-small grow-customer-details-grey-color">
            {ledgerMap?.outStandingBalance && ledgerMap?.outStandingBalance > 0
              ? 'To Receive'
              : 'To Pay'}
          </span>
          {isLoadingLedger ? (
            <Skeleton animation="wave" variant="text" width={50} height={18} />
          ) : (
            <span>
              {getFormattedAmount(ledgerMap?.outStandingBalance ?? 0)}
            </span>
          )}
        </div>
      </div>
      <div className="grow-customer-details-info">
        <span className="seller-font-size-regular primary-font-semibold grow-customer-details-grey-color">
          Customer Details
        </span>
        <div className="grow-customer-details-divider" />
        <div className="grow-customer-details-info-column">
          {infoMap?.map((i) => {
            return (
              <div>
                <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span">
                  {i?.label}:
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
                    name={i?.label}
                    value={i?.value}
                    disabled
                    className="primary-font-regular seller-font-size-regular"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
