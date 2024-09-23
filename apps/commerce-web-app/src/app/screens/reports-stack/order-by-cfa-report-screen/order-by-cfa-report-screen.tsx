import {
  AppliedSmartFilterView,
  CustomHeader,
  Toast,
} from '@zonofi/seller-design-system';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, TableSkeleton, globalStyles } from '@zonofi/shared';
import {
  ReportHeader,
  ReportsBaseLayout,
  ReportSummaryCard,
  ReportsTableLayout,
  ReportList,
  SchedulerDrawer,
  ViewScheduler,
  ReportType,
  EmptyReportScreen,
} from '@zonofi/commerce-reports-stack';
import { SuccessModal } from '@zonofi/commerce-common';
import './order-by-cfa-report-screen.scss';
import { useOrderByCfaReport } from './hooks/useOrderByCfaReport';

import React from 'react';

interface OrderByCFAReportScreenProps {}

export const OrderByCFAReportScreen: React.FC<
  OrderByCFAReportScreenProps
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
    tableData,
    setSortBy,
    sortDirection,
    setSortDirection,
    setDrawerOpen,
    drawerOpen,
    theme,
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
  } = useOrderByCfaReport();

  return (
    <ReportsBaseLayout>
      <ReportHeader
        dateSelectionRange={{ dateSelectionRange, setDateSelectionRange }}
        lastUpdateAt={lastUpdatedAt ?? '-'}
        reportType={ReportType.CFA_ORDER_REPORT}
        reportHeadingLabel={'Supply Tracker'}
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
          <ReportSummaryCard summaryData={data} />
        ))}
      </div>
      <ReportsTableLayout>
        <div className="order-by-cfa-report-custom-header">
          <CustomHeader
            left={[]}
            right={['search', 'filter', 'scheduler', 'break', 'pagination']}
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
            onScheduleOpen={() => {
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
            filter={{ listInputItemOptions: filters }}
          />
        </div>
        <AppliedSmartFilterView
          extraJSXElements={{
            left: [
              <div
                className="schedule-report-button"
                onClick={() => {
                  setSelectedSchedule(undefined);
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
        <div className="order-by-cfa-report-table-view">
          {isReportFetching?.isDataLoading ||
          isReportFetching?.isEnterLoading ? (
            <div className="order-by-cfa-report-table-loading-view">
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
          reportType={ReportType.CFA_ORDER_REPORT}
          reportId={reportId}
          selectedSchedule={selectedSchedule}
          setViewSchedulersDrawerOpen={setViewSchedulersDrawerOpen}
          setSuccessModal={setSuccessModal}
          setToastMsg={setToastMsg}
          reportHeadingLabel={'Supply Tracker'}
        />
        <ViewScheduler
          setDrawerOpen={setViewSchedulersDrawerOpen}
          drawerOpen={viewSchedulersDrawerOpen}
          reportType={ReportType.CFA_ORDER_REPORT}
          reportId={reportId}
          setCreateScheduleDrawerOpen={setDrawerOpen}
          setSelectedSchedule={setSelectedSchedule}
          setSuccessModal={setSuccessModal}
          reportHeadingLabel={'Supply Tracker'}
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
              <span className="order-by-cfa-report-success-msg-heading">
                {successModal.heading}
              </span>
              <span className="order-by-cfa-report-success-msg-descreption">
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
