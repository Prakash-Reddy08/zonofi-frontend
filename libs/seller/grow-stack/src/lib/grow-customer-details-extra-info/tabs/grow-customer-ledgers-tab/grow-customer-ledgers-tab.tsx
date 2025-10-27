import React from 'react';
import './grow-customer-ledgers-tab.scss';
import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useGrowCustomerLedger } from './use-grow-customer-ledger';
import {
  dispatch,
  ListInputItemOptions,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { GrowCustomerDetailsNoInfo } from '../../grow-customer-info-no-data';

export const GrowCustomerLedgers: React.FC = () => {
  const {
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    setSortBy,
    sortDirection,
    setSortDirection,
    columnConfig,
    getRowCellDataMap,
    fetchLedgersAPIResponse,
    dateSelectionRange,
    setDateSelectionRange,
    setOpenCalender,
    openCalender,
    fetchLeaderAPIFn,
  } = useGrowCustomerLedger();
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  return (
    <div className="grow-customer-ledgers">
      <div className="grow-customer-ledgers-header">
        <CustomHeader
          heading={{ text: 'Ledger' }}
          left={['heading']}
          right={['search', 'filter', 'calendar', 'pagination']}
          pagination={{
            startRecord: fetchLedgersAPIResponse?.data?.startRecord ?? 0,
            endRecord: fetchLedgersAPIResponse?.data?.endRecord ?? 0,
            totalRecords:
              fetchLedgersAPIResponse?.data?.totalPartyAccountBook ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              (fetchLedgersAPIResponse?.data?.totalPartyAccountBook ?? 0) /
                pageSize
            ),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
          filter={{
            listInputItemOptions: [ListInputItemOptions.ledgerTransactionType],
          }}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
          search={{
            handleKeyEnter: () => fetchLeaderAPIFn(true),
            renderSearchCard: () => null,
            searchData: fetchLedgersAPIResponse?.data?.partyAccountBook ?? [],
            showSearchCard: false,
            isLoading: fetchLedgersAPIResponse?.isLoading,
            onCancelSearch: () => {
              setPageNo(1);
              dispatch(updateSearchKey(''));
            },
            showEnterIcon: true,
            placeholderText:
              'Search by Customer Name, Customer Code, Mobile Number',
          }}
        />
      </div>
      <AppliedSmartFilterView />
      {fetchLedgersAPIResponse?.isLoading ? (
        <TableSkeleton columnCount={4} />
      ) : fetchLedgersAPIResponse?.data?.partyAccountBook?.length === 0 ||
        fetchLedgersAPIResponse?.data?.partyAccountBook === undefined ? (
        <GrowCustomerDetailsNoInfo
          title="No Ledgers Found"
          image={SHARED_PNGS.NoLedgersImage}
        />
      ) : (
        <AllInclusiveTable
          wrapperClassName="fixActionColumn order-data-table"
          columns={columns}
          data={getRowCellDataMap() || []}
        />
      )}
    </div>
  );
};
