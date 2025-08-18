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
import { ZoCustomerDetails } from '@zonofi/zo-components';
import { isDate, isNaN } from 'lodash';

export const LedgerCustomerScreen: React.FC = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);

  const [fetchLedgerCustomersAPI, fetchLedgerCustomersAPIResponse] =
    useLedgerCustomerMutation();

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
    return fetchLedgerCustomersAPIResponse?.data?.data?.map((item, index) => {
      const onGoToLedger = () => {
        dispatch(updateSearchKey(''));
        dispatch(updateSearchActive(false));
        dispatch(
          updateSelectedCustomerDetails({
            id: item?.inviteId,
            name: item?.customerName ?? '',
          })
        );
        navigate(`${location.pathname}/${item?.inviteId}`);
      };
      return {
        sNo: item?.sNo,
        customerName: (
          <ZoCustomerDetails
            customer={{
              id: item?.inviteId,
              companyName: item?.customerName,
              customerName: item?.customerName || 'N/A',
              isLocked: false,
            }}
            index={index}
            onClick={() => {}}
          />
        ),
        customerCode: item?.customerCode,
        creditLimit: getFormattedAmount(item?.creditLimit),
        outstandingAmt: getFormattedAmount(item?.outstandingAmount),
        lastUpdatedDate: !isNaN(new Date(item?.lastUpdatedDate)?.getTime())
          ? moment(item?.lastUpdatedDate).format('DD/MM/YYYY')
          : '-',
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
  }, [pageNo, pageSize]);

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
          <AllInclusiveTable
            columns={columns}
            data={getData() || []}
            wrapperClassName={'fixActionColumn'}
          />
        )}
      </div>
    </div>
  );
};
