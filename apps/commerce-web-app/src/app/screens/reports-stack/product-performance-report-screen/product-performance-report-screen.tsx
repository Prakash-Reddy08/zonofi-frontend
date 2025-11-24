import React, { useContext } from 'react';
import { SuccessModal } from '@zonofi/commerce-common';
import {
  CustomHeader,
  AppliedSiftFilterView,
  Toast,
  AppliedSmartFilterView,
} from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
  ListInputItemOptionsWithSearch,
  SiftScreenEnum,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import {
  EmptyReportScreen,
  ReportHeader,
  ReportList,
  ReportSummaryCard,
  ReportType,
  ReportsBaseLayout,
  ReportsTableLayout,
  SchedulerDrawer,
  ViewScheduler,
} from '@zonofi/commerce-reports-stack';
import './product-performance-report-screen.scss';
import { useProductPerformanceReport } from './hooks/useProductPerformanceReport';
import { ZoButton } from '@zonofi/zo-components';
import { isEmpty } from 'lodash';

export const ProductPerformanceReportScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const {
    searchText,
    lastUpdatedAt,
    summaryData,
    showSearchedResults,
    onEnterPagination,
    pagination,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    handleKeyEnter,
    showSearchCard,
    reportData,
    isReportFetching,
    tableData,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    setDrawerOpen,
    drawerOpen,
    reportId,
    setViewSchedulersDrawerOpen,
    viewSchedulersDrawerOpen,
    setSelectedSchedule,
    selectedSchedule,
    setSuccessModal,
    successModal,
    setToastMsg,
    toastMsg,
    reportColumnConfig,
  } = useProductPerformanceReport();

  return (
    <ReportsBaseLayout>
      <ReportHeader
        lastUpdateAt={lastUpdatedAt}
        reportType={ReportType.PRODUCT_PERFORMANCE_REPORT}
        reportHeadingLabel={'Product Analysis Report'}
        pageNo={pageNo}
        pageSize={pageSize}
        sortBy={sortBy}
        sortDirection={sortDirection}
      />
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        {summaryData?.map((data) => (
          <ReportSummaryCard summaryData={data} isShowPercentage={false} />
        ))}
      </div>
      <ReportsTableLayout>
        <div className="product-performance-report-custom-header">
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
            onScheduleOpen={() => {
              setSelectedSchedule(undefined);
              setViewSchedulersDrawerOpen(true);
            }}
            search={{
              renderSearchCard: () => null,
              handleKeyEnter: handleKeyEnter,
              showSearchCard: showSearchCard,
              searchData: reportData?.reportSearchData ?? [],
              isLoading: isReportFetching?.isSearchLoading,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText: 'Search by Product Title, SKU Code',
            }}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.categories,
                ListInputItemOptions.divisions,
              ],
              //   listInputItemOptionsWithSearch: [
              //     ListInputItemOptionsWithSearch.customers,
              //   ],
            }}
            SiftScreenType={SiftScreenEnum.PRODUCT_PERFORMANCE_REPORTS}
          />
        </div>
        <AppliedSiftFilterView />
        <div className="product-performance-report-table-view">
          {isReportFetching?.isDataLoading ||
          isReportFetching?.isEnterLoading ||
          isReportFetching?.isApiUninitialised ? (
            <div className="product-performance-report-table-loading-view">
              <TableSkeleton columnCount={5} />
            </div>
          ) : tableData?.length === 0 ? (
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
                text={
                  'No data available for the selected date range. Track SKUs, customers, CFAs, and order metrics here once activity begins'
                }
                textContainerStyles={{
                  width: '570px',
                }}
              />
            )
          ) : (
            <ReportList
              reportsData={tableData ?? []}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={reportColumnConfig}
              startRecord={pagination?.startRecord}
              reportType={ReportType.PRODUCT_PERFORMANCE_REPORT}
            />
          )}
        </div>
        <SchedulerDrawer
          setDrawerOpen={setDrawerOpen}
          drawerOpen={drawerOpen}
          reportType={ReportType.PRODUCT_PERFORMANCE_REPORT}
          reportId={reportId}
          selectedSchedule={selectedSchedule}
          setViewSchedulersDrawerOpen={setViewSchedulersDrawerOpen}
          setSuccessModal={setSuccessModal}
          setToastMsg={setToastMsg}
          reportHeadingLabel={'Product Analysis Report'}
        />
        <ViewScheduler
          setDrawerOpen={setViewSchedulersDrawerOpen}
          drawerOpen={viewSchedulersDrawerOpen}
          reportType={ReportType.PRODUCT_PERFORMANCE_REPORT}
          reportId={reportId}
          setCreateScheduleDrawerOpen={setDrawerOpen}
          setSelectedSchedule={setSelectedSchedule}
          setSuccessModal={setSuccessModal}
          reportHeadingLabel={'Product Analysis Report'}
          toastData={() => (
            <Toast
              open={toastMsg.toast}
              setToast={() =>
                setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
              }
              title={toastMsg.title}
              description={toastMsg.msg}
              toastType={toastMsg.toastType}
            />
          )}
        />
        <SuccessModal
          open={successModal.open}
          onClose={() => {
            setSuccessModal({ ...successModal, open: false });
          }}
          successMessage={
            <>
              <span className="product-performance-report-success-msg-heading">
                {successModal.heading}
              </span>
              <span className="product-performance-report-success-msg-descreption">
                {successModal.successMsg}
              </span>
            </>
          }
          buttonText={'Done'}
          onButtonPress={() => {
            setSuccessModal({ ...successModal, open: false });
          }}
        />
      </ReportsTableLayout>
    </ReportsBaseLayout>
  );
};
