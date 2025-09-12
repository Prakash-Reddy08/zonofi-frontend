import { getFormattedAmount } from '@zonofi/common';
import { SearchCard } from '@zonofi/seller-design-system';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoCustomerDetails } from '@zonofi/zo-components';
import React from 'react';

interface LedgerCustomerItem {
  sNo: number;
  inviteId: string;
  customerName: string;
  customerFirmName: string;
  customerCode: string;
  creditLimit: number;
  outstandingAmount: number;
  lastUpdatedDate: string;
}

export const LedgerCustomerSearchCard: React.FC<any> = ({
  item,
  onGoToLedger,
}: {
  item: LedgerCustomerItem;
  onGoToLedger: (item: LedgerCustomerItem) => void;
}) => {
  return (
    <SearchCard
      left={
        <div className="ledger-customer-screen-header-search-card">
          <ZoCustomerDetails
            customer={{
              id: item?.inviteId,
              companyName: item?.customerFirmName || 'N/A',
              customerName: item?.customerName || 'N/A',
              isLocked: false,
            }}
            onClick={() => onGoToLedger(item)}
          />
          <div className="ledger-customer-screen-header-search-card-divider" />
          <div className="ledger-customer-screen-header-search-card-section seller-font-size-mini">
            <div>
              <span className="primary-font-regular">Credit Limit:</span>
              <span className="primary-font-semibold">
                {getFormattedAmount(item?.creditLimit)}
              </span>
            </div>
            <div>
              <span className="primary-font-regular">Outstanding Amount:</span>
              <span className="primary-font-semibold">
                {getFormattedAmount(item?.outstandingAmount)}
              </span>
            </div>
          </div>
        </div>
      }
      right={
        <>
          <div
            className="ledger-customer-screen-table-action"
            onClick={() => onGoToLedger(item)}
          >
            <span className="seller-font-size-regular primary-font-semibold">
              Go to Ledger
            </span>
            <SHARED_SVGS.RightArrowComp />
          </div>
        </>
      }
    />
  );
};
