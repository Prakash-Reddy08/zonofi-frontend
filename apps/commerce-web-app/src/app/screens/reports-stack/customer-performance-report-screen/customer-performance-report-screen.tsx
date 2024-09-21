import { SuccessModal } from '@zonofi/commerce-common';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Toast,
} from '@zonofi/seller-design-system';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import {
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
  useReportsDataHook,
} from '@zonofi/commerce-reports-stack';
import React, { useContext, useEffect } from 'react';
import './customer-performance-report-screen.scss';
import { useCustomerPerformanceReport } from './hooks/useCustomerPerformanceReport';

export const CustomerPerformanceReportScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const {
    dateSelectionRange,
    lastUpdatedAt,
    setDateSelectionRange,
    showSearchedResults,
    onEnterPagination,
    pagination,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    renderSearchCard,
    handleKeyEnter,
    showSearchCard,
    isReportFetching,
    openCalender,
    setOpenCalender,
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
    summaryData,
    reportData,
    tableData,
  } = useCustomerPerformanceReport();

  useEffect(() => {
    setSortBy('totalOrders');
  }, []);

  return (
    <ReportsBaseLayout>
      <ReportHeader
        dateSelectionRange={{ dateSelectionRange, setDateSelectionRange }}
        lastUpdateAt={lastUpdatedAt ?? '-'}
        reportType={ReportType.CUSTOMER_PERFORMANCE_REPORT}
        reportHeadingLabel={'Customer Analysis Report'}
        calendar={{
          dateSelectionRange: dateSelectionRange,
          setDateSelectionRange: setDateSelectionRange,
          open: openCalender,
          setOpen: setOpenCalender,
        }}
      />
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        {summaryData?.map((data) => (
          <ReportSummaryCard summaryData={data} isShowPercentage={false} />
        ))}
      </div>
      <ReportsTableLayout>
        <div className="customer-performance-report-custom-header">
          <CustomHeader
            left={[]}
            right={['search', 'filter', 'scheduler', 'break', 'pagination']}
            pagination={{
              startRecord: showSearchedResults
                ? onEnterPagination?.startRecord
                : pagination?.startRecord ?? 0,
              endRecord: showSearchedResults
                ? onEnterPagination?.endRecord
                : pagination?.endRecord ?? 0,
              totalRecords: showSearchedResults
                ? onEnterPagination?.totalRecords
                : pagination?.totalRecords ?? 0,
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
              renderSearchCard: renderSearchCard,
              handleKeyEnter: handleKeyEnter,
              showSearchCard: showSearchCard,
              searchData: reportData?.reportSearchData ?? [],
              isLoading: isReportFetching?.isSearchLoading,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText: 'Search by Product Title, SKU Code',
            }}
            filter={{ listInputItemOptions: [] }}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
          />
        </div>
        <AppliedSmartFilterView
          extraJSXElements={{
            left: [
              <div
                className="schedule-report-button"
                onClick={() => {
                  setDrawerOpen(true);
                }}
              >
                <img src={SHARED_SVGS.ScheduleIcon} alt="" />
                <div
                  style={theme.fontConfig.semiBold}
                  className="schedule-report-text"
                >
                  Schedule Report
                </div>
              </div>,
            ],
          }}
        />
        <div className="customer-performance-report-table-view">
          {isReportFetching?.isDataLoading ||
          isReportFetching?.isEnterLoading ? (
            <div className="customer-performance-report-table-loading-view">
              <TableSkeleton columnCount={5} />
            </div>
          ) : tableData?.length === 0 ? (
            <EmptyReportScreen />
          ) : (
            <ReportList
              reportsData={tableData ?? []}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={reportColumnConfig}
              startRecord={pagination?.startRecord}
            />
          )}
        </div>
        <SchedulerDrawer
          setDrawerOpen={setDrawerOpen}
          drawerOpen={drawerOpen}
          reportType={ReportType.CUSTOMER_PERFORMANCE_REPORT}
          reportId={reportId}
          selectedSchedule={selectedSchedule}
          setViewSchedulersDrawerOpen={setViewSchedulersDrawerOpen}
          setSuccessModal={setSuccessModal}
          setToastMsg={setToastMsg}
          reportHeadingLabel={'Customer Analysis Report'}
        />
        <ViewScheduler
          setDrawerOpen={setViewSchedulersDrawerOpen}
          drawerOpen={viewSchedulersDrawerOpen}
          reportType={ReportType.CUSTOMER_PERFORMANCE_REPORT}
          reportId={reportId}
          setCreateScheduleDrawerOpen={setDrawerOpen}
          setSelectedSchedule={setSelectedSchedule}
          setSuccessModal={setSuccessModal}
          reportHeadingLabel={'Customer Analysis Report'}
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
              <span className="customer-performance-report-success-msg-heading">
                {successModal.heading}
              </span>
              <span className="customer-performance-report-success-msg-descreption">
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
