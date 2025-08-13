import React, { useMemo } from 'react';
import './ledger-customer-screen.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { LedgerCustomerConfig } from './ledger-customer-config';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';

export const LedgerCustomerScreen: React.FC = () => {
  const data = {
    startRecord: 1,
    endRecord: 20,
    totalRecord: 100,
    data: [
      {
        sNo: 1,
        customerName: 'Hero Motors Ltd',
        contactPerson: 'Arshpreet Chatta',
        phone: '+91-9876543210',
        customerCode: '2190012',
        creditLimit: 38000,
        outstandingAmount: 38000,
        lastUpdatedDate: '2025-08-12',
      },
      {
        sNo: 2,
        customerName: 'Hero Motors Ltd',
        contactPerson: 'Arshpreet Chatta',
        phone: '+91-9876543210',
        customerCode: '2190012',
        creditLimit: 38000,
        outstandingAmount: 38000,
        lastUpdatedDate: '2025-08-12',
      },
    ],
  };

  const isLoading = useMemo(() => {
    return false;
  }, []);
  const columns = useReactTableCell(
    LedgerCustomerConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getData = () => {
    return data?.data?.map((item) => {
      return {
        sNo: item?.sNo,
        customerName: item?.customerName,
        customerCode: item?.customerCode,
        creditLimit: getFormattedAmount(item?.creditLimit),
        outstandingAmt: getFormattedAmount(item?.outstandingAmount),
        lastUpdatedDate: moment(item?.lastUpdatedDate).format(
          'DD/MM/YYYY, hh:mm A'
        ),
        actions: (
          <div className="ledger-customer-screen-table-action">
            <span className="seller-font-size-regular primary-font-semibold">
              Go to Ledger
            </span>
            <SHARED_SVGS.RightArrowComp />
          </div>
        ),
      };
    });
  };
  return (
    <div className="ledger-customer-screen">
      <div className="ledger-customer-screen-header">
        <CustomHeader
          left={['heading']}
          right={['search', 'break', 'pagination']}
          heading={{ text: 'Ledgers' }}
          pagination={{
            startRecord: 0,
            endRecord: 0,
            totalRecords: 0,
            pageNo: 0,
            setPageNo: () => {},
            lastPage: 0,
          }}
        />
      </div>
      <div className="ledger-customer-screen-table">
        {isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : false ? (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoFormsImage}
            heading="No Customers Found"
            text=""
          />
        ) : (
          <AllInclusiveTable columns={columns} data={getData() || []} />
        )}
      </div>
    </div>
  );
};
