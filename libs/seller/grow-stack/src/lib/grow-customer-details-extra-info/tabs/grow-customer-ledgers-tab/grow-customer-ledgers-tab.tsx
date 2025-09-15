import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import './grow-customer-ledgers-tab.scss';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  getLedgerDocType,
} from '@zonofi/shared';
import {
  ColumnConfig,
  getAppliedFilters,
  getWorkspaceId,
  useAppSelector,
  useGetCustomerLedgerMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';

const defaultDateRange = {
  startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

export const GrowCustomerLedgers: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [sortBy, setSortBy] = useState('transactionDate');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultDateRange);

  const [fetchLedgersAPI, fetchLedgersAPIResponse] =
    useGetCustomerLedgerMutation();

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  const columnConfig: Record<string, ColumnConfig> = {
    docNumber: {
      name: 'Document Number',
    },
    date: {
      name: 'Date',
      sortField: 'transactionDate',
    },
    docType: {
      name: 'Document Type',
    },
    credited: {
      name: 'Credited',
      sortField: 'credited',
      alignment: 'flex-end',
    },
    debited: {
      name: 'Debited',
      sortField: 'debited',
    },
    balance: {
      name: 'Balance',
      sortField: 'balance',
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const getRowCellDataMap = () => {
    return fetchLedgersAPIResponse?.data?.partyAccountBook?.map((ledger) => {
      return {
        docNumber: ledger?.docNumber,
        date: ledger?.transactionDate
          ? moment(ledger?.transactionDate).format('DD/MM/YYYY')
          : '-',
        docType: getLedgerDocType(ledger?.transactionType),
        credited: getFormattedAmount(ledger?.creditAmount),
        debited: getFormattedAmount(ledger?.debitAmount),
        balance: getFormattedAmount(ledger?.balance),
      };
    });
  };

  useEffect(() => {
    const formattedStartDate = moment(dateSelectionRange.startDate).format(
      'YYYY-MM-DD'
    );
    const formattedEndDate = moment(dateSelectionRange.endDate).format(
      'YYYY-MM-DD'
    );
    fetchLedgersAPI({
      sellerWorkspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      sortBy: sortBy,
      sortDirection: sortDirection,
      startDate: formattedStartDate,
      endDate: formattedEndDate,
      inviteId: customerId || '',
    });
  }, [pageNo, sortBy, sortDirection, pageSize, workspaceId]);

  return (
    <div className="grow-customer-invoices">
      <div className="grow-customer-invoices-header">
        <CustomHeader
          heading={{ text: 'Ledger' }}
          left={['heading']}
          right={['pagination']}
          pagination={{
            startRecord: fetchLedgersAPIResponse?.data?.startRecord ?? 0,
            endRecord: fetchLedgersAPIResponse?.data?.endRecord ?? 0,
            totalRecords:
              fetchLedgersAPIResponse?.data?.totalPartyAccountBook ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              fetchLedgersAPIResponse?.data?.totalPartyAccountBook ??
                0 / pageSize
            ),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
        />
      </div>
      {fetchLedgersAPIResponse?.isLoading ? (
        <TableSkeleton columnCount={4} />
      ) : fetchLedgersAPIResponse?.data?.partyAccountBook?.length === 0 ? (
        <EmptyView header="No Ledgers Found" image="" />
      ) : (
        <AllInclusiveTable columns={columns} data={getRowCellDataMap() || []} />
      )}
    </div>
  );
};
