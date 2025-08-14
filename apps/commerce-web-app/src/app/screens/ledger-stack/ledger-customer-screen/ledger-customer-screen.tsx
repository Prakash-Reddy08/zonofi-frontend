import React, { useEffect, useMemo, useState } from 'react';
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
import {
  dispatch,
  getAppliedFilters,
  getPaginationKey,
  getWorkspaceId,
  updateSearchActive,
  updateSearchKey,
  updateSelectedCustomerDetails,
  useAppSelector,
  useLedgerCustomerMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';

export const LedgerCustomerScreen: React.FC = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);

  const [fetchLedgerCustomersAPI, fetchLedgerCustomersAPIResponse] =
    useLedgerCustomerMutation();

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
        customerId: '1234',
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
        customerId: '1234',
      },
    ],
  };

  const isLoading = useMemo(() => {
    return fetchLedgerCustomersAPIResponse?.isLoading;
  }, [fetchLedgerCustomersAPIResponse]);

  const columns = useReactTableCell(
    LedgerCustomerConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getData = () => {
    return data?.data?.map((item) => {
      const onGoToLedger = () => {
        dispatch(updateSearchKey(''));
        dispatch(updateSearchActive(false));
        dispatch(
          updateSelectedCustomerDetails({
            id: item?.customerId,
            name: item?.customerName ?? '',
          })
        );
        navigate(`${location.pathname}/${item?.customerId}`);
      };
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
          <div
            className="ledger-customer-screen-table-action"
            onClick={onGoToLedger}
          >
            <span className="seller-font-size-regular primary-font-semibold">
              Go to Ledger
            </span>
            <SHARED_SVGS.RightArrowComp />
          </div>
        ),
      };
    });
  };

  useEffect(() => {
    fetchLedgerCustomersAPI({
      sellerWorkspaceId: workspaceId,
      inviteIds: [],
      pageNo: pageNo,
      pageSize: pageSize,
    });
  }, []);

  return (
    <div className="ledger-customer-screen">
      <div className="ledger-customer-screen-header">
        <CustomHeader
          left={['heading']}
          right={['search', 'break', 'pagination']}
          heading={{ text: 'Ledgers' }}
          pagination={{
            startRecord:
              fetchLedgerCustomersAPIResponse?.data?.startRecord || 0,
            endRecord: fetchLedgerCustomersAPIResponse?.data?.endRecord || 0,
            totalRecords:
              fetchLedgerCustomersAPIResponse?.data?.totalRecord || 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage:
              Math.ceil(
                (fetchLedgerCustomersAPIResponse?.data?.totalRecord || 0) /
                  pageSize
              ) || 0,
            setPageSize: setPageSize,
            pageSize: pageSize,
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
