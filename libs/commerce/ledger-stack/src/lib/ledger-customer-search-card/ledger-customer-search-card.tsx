import { SearchCard } from '@zonofi/seller-design-system';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoCustomerDetails } from '@zonofi/zo-components';
import React from 'react';

interface LedgerCustomerItem {
  sNo: number;
  inviteId: string;
  customerName: string;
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
        <>
          <div>
            <ZoCustomerDetails
              customer={{
                id: item?.inviteId,
                companyName: item?.customerName,
                customerName: item?.customerName || 'N/A',
                isLocked: false,
              }}
              onClick={() => {}}
            />
          </div>
        </>
      }
      right={
        <>
          {' '}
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
