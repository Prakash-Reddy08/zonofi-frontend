import React from 'react';
import './dynamic-segments-report-details.scss';
import { useDynamicSegmentsReportDetails } from './hooks/use-dynamic-segments-report-details';
import {
  ReportHeader,
  ReportList,
  ReportsBaseLayout,
  ReportsTableLayout,
  ReportType,
} from '@zonofi/commerce-reports-stack';
import {
  EmptyViewNew,
  globalStyles,
  SHARED_PNGS,
  TableSkeleton,
} from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import {
  clearAppliedFilter,
  dispatch,
  SiftScreenEnum,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import {
  AppliedSiftFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';

export const DynamicSegmentsReportDetails: React.FC = () => {
  const {
    pageNo,
    pageSize,
    searchText,
    showSearchedResults,
    onEnterPagination,
    pagination,
    onSelectPage,
    setPageNo,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    reportColumnConfig,
    reportsData,
    appliedFilters,
    isReportFetching,
    lastUpdatedAt,
    segmentName,
  } = useDynamicSegmentsReportDetails();
  return (
    <ReportsBaseLayout>
      <ReportHeader
        lastUpdateAt={lastUpdatedAt}
        reportType={ReportType.DYNAMIC_SEGMENTS_REPORTS}
        reportHeadingLabel={segmentName}
        pageNo={pageNo}
        pageSize={pageSize}
        sortBy={sortBy}
        sortDirection={sortDirection}
        isBackEnabled={true}
        isCalendarHidden={true}
      />
      <ReportsTableLayout>
        <div className="dynamic-segments-report-custom-header">
          <CustomHeader
            left={[]}
            right={['filter', 'break', 'pagination']}
            pagination={{
              startRecord: showSearchedResults
                ? onEnterPagination?.startRecord
                : (pagination?.startRecord ?? 0),
              endRecord: showSearchedResults
                ? onEnterPagination?.endRecord
                : (pagination?.endRecord ?? 0),
              totalRecords: showSearchedResults
                ? onEnterPagination?.totalRecords
                : (pagination?.totalRecords ?? 0),
              setPageNo: setPageNo,
              pageNo: pageNo ?? 1,
              lastPage:
                Math.ceil(
                  showSearchedResults
                    ? onEnterPagination?.totalRecords
                    : pagination?.totalRecords / pageSize
                ) ?? 20,
              pageSize: pageSize ?? 20,
              setPageSize: onSelectPage,
            }}
            // search={{
            //   renderSearchCard: renderSearchCard,
            //   handleKeyEnter: handleKeyEnter,
            //   showSearchCard: showSearchCard,
            //   searchData: reportData?.reportSearchData ?? [],
            //   isLoading: isReportFetching?.isSearchLoading,
            //   onCancelSearch: () => dispatch(updateSearchKey('')),
            //   placeholderText: 'Search by Customer Name',
            // }}
            // filter={{
            //   listInputItemOptions: [
            //     ListInputItemOptions.states,
            //     ListInputItemOptions.pinCode,
            //   ],
            //   listInputItemOptionsWithSearch: [
            //     ListInputItemOptionsWithSearch.customers,
            //   ],
            // }}
            SiftScreenType={SiftScreenEnum.DYNAMIC_SEGMENTS_REPORTS}
          />
        </div>
        <AppliedSiftFilterView />
        {/* <AppliedSmartFilterView /> */}
        <div className="dynamic-segments-report-table-view">
          {isReportFetching?.isDataLoading ||
          isReportFetching?.isEnterLoading ||
          isReportFetching?.isApiUninitialised ? (
            <div className="dynamic-segments-report-table-loading-view">
              <TableSkeleton columnCount={5} />
            </div>
          ) : reportsData?.length === 0 ? (
            searchText ? (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoSearchResultsImage}
                heading={'No Search Results Found'}
                text={
                  'We couldn’t find any reports matching your search. Try a different keyword.'
                }
                textContainerStyles={{
                  width: '320px',
                }}
              />
            ) : !isEmpty(
                Object.entries(appliedFilters).filter(
                  ([key]) => key !== 'sortField'
                )
              ) ? (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoFilteredResults}
                heading={'No Filter Results Found'}
                text={'Adjust the filters to view relevant reports.'}
                button={
                  <ZoButton
                    onClick={() => {
                      dispatch(clearAppliedFilter());
                    }}
                    label={'Clear Filter'}
                    className="clear-filter-btn primary-font-semibold"
                  />
                }
              />
            ) : (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoReportsImage}
                heading={'No Reports Available'}
                text={'No data available for the selected date range'}
                textContainerStyles={{
                  width: '570px',
                }}
              />
            )
          ) : (
            <ReportList
              reportsData={reportsData ?? []}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={reportColumnConfig}
              startRecord={pagination?.startRecord}
              isLastColumnFixed={false}
              reportType={ReportType.DYNAMIC_SEGMENTS_REPORTS}
            />
          )}
        </div>
      </ReportsTableLayout>
    </ReportsBaseLayout>
  );
};
