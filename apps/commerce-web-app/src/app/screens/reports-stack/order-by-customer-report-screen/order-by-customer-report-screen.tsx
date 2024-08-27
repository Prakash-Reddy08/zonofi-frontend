import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  dispatch,
  getConfigByTableKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TableSkeleton } from '@zonofi/shared';
import {
  ReportHeader,
  ReportsBaseLayout,
  useReportsDataHook,
  ReportSummaryCard,
  ReportsTableLayout,
  ReportList,
} from 'commerce/reports-stack';

import React from 'react';

interface OrderByCustomerReportScreenProps {}

export const OrderByCustomerReportScreen: React.FC<
  OrderByCustomerReportScreenProps
> = () => {
  const {
    dateSelectionRange,
    lastUpdatedAt,
    summaryData,
    setDateSelectionRange,
    isSearchShow,
    onEnterPagination,
    pagination,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    renderSearchCard,
    handleKeyEnter,
    showSearchCard,
    reportData,
    isReportFetching,
    openCalender,
    setOpenCalender,
    filters,
    listData,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
  } = useReportsDataHook({
    reportType: 'Customer',
  });

  const columnConfig = useAppSelector(
    getConfigByTableKey('customerOrderReport')
  );

  return (
    <ReportsBaseLayout>
      <ReportHeader
        dateSelectionRange={{ dateSelectionRange, setDateSelectionRange }}
        lastUpdateAt={lastUpdatedAt ?? '-'}
        reportType={'Customer'}
      />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {summaryData?.map((data) => (
          <ReportSummaryCard summaryData={data} />
        ))}
      </div>
      <ReportsTableLayout>
        <div
          style={{
            padding: '0px 16px',
          }}
        >
          <CustomHeader
            left={['heading']}
            right={['search', 'filter', 'calendar', 'break', 'pagination']}
            heading={{
              text: 'Products',
            }}
            pagination={{
              startRecord: isSearchShow
                ? onEnterPagination?.startRecord
                : pagination?.startRecord ?? 0,
              endRecord: isSearchShow
                ? onEnterPagination?.endRecord
                : pagination?.endRecord ?? 0,
              totalRecords: isSearchShow
                ? onEnterPagination?.totalRecords
                : pagination?.totalRecords ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo ?? 1,
              lastPage:
                Math.ceil(
                  isSearchShow
                    ? onEnterPagination?.totalRecords
                    : pagination?.totalRecords / pageSize
                ) ?? 20,
              pageSize: pageSize ?? 20,
              setPageSize: onSelectPage,
            }}
            search={{
              renderSearchCard: renderSearchCard,
              handleKeyEnter: handleKeyEnter,
              showSearchCard: showSearchCard,
              searchData: reportData?.reportSearchData ?? [],
              isLoading: isReportFetching?.isSearchLoading,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText: 'Search by Product Title, SKU Code',
            }}
            filter={{ listInputItemOptions: filters }}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
          />
        </div>
        <AppliedSmartFilterView />
        <div
          style={{
            height: '100vh',
            overflow: 'auto',
            position: 'relative',
            zIndex: -1,
          }}
        >
          {isReportFetching?.isDataLoading ||
          isReportFetching?.isEnterLoading ? (
            <div style={{ height: '100vh', display: 'flex' }}>
              <TableSkeleton columnCount={5} />
            </div>
          ) : (
            <ReportList
              reportsData={listData ?? []}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={columnConfig}
            />
          )}
        </div>
      </ReportsTableLayout>
    </ReportsBaseLayout>
  );
};
