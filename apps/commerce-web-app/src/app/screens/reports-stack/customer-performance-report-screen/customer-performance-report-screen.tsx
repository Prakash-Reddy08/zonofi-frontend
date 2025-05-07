import { SuccessModal } from '@zonofi/commerce-common';
import {
  AppliedSiftFilterView,
  CustomHeader,
  Toast,
} from '@zonofi/seller-design-system';
import {
  dispatch,
  ListInputItemOptions,
  ListInputItemOptionsWithSearch,
  SiftScreenEnum,
  updateColumnToggleState,
} from '@zonofi/seller-rtk-store';
import {
  PRINCIPAL_COMMERCE_APP_ROUTES,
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
import React, { useContext } from 'react';
import './customer-performance-report-screen.scss';
import { useCustomerPerformanceReport } from './hooks/useCustomerPerformanceReport';
import { useNavigate } from 'react-router-dom';
import { CustomerDetailsDrawer } from '@zonofi/commerce-customers-stack';

export const CustomerPerformanceReportScreen: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const {
    lastUpdatedAt,
    showSearchedResults,
    onEnterPagination,
    pagination,
    pageNo,
    pageSize,
    sortBy,
    onSelectPage,
    setPageNo,
    handleKeyEnter,
    showSearchCard,
    isReportFetching,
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
    getReportSearchResults,
    footerData,
    setIsCustomerDetailsDrawerOpen,
    isCustomerDetailsDrawerOpen,
    selectedId,
    setSelectedId,
    additionalColumns,
  } = useCustomerPerformanceReport();

  console.log(reportData, 'debugging report data');
  const newReportsData = reportData?.reportsData?.map((item) => {
    return {
      ...item,
      customerName: (
        <a
          onClick={() => {
            navigate(PRINCIPAL_COMMERCE_APP_ROUTES.ORDER_REPORTS);
          }}
        >
          {' '}
          {item?.customerName}
        </a>
      ),
    };
  });

  const updatedReportData = {
    reportsData: newReportsData,
    searchData: reportData?.reportSearchData,
    reportEnterData: reportData?.reportEnterData,
  };

  const newTableData =
    tableData?.length > 0 ? [...newReportsData, footerData] : [];
  console.log('debugging new table data', selectedId);

  return (
    <ReportsBaseLayout>
      <ReportHeader
        lastUpdateAt={lastUpdatedAt}
        reportType={ReportType.CUSTOMER_PERFORMANCE_REPORT}
        reportHeadingLabel={'Customer Analysis Report'}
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
        <div className="customer-performance-report-custom-header">
          <CustomHeader
            left={[]}
            right={['columns', 'filter', 'break', 'pagination']}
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
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: 'customerPerformanceReport',
                    toggleColumn: val.key,
                  })
                );
              },
            }}
            onScheduleOpen={() => {
              setSelectedSchedule(undefined);
              setViewSchedulersDrawerOpen(true);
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
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.states,
                ListInputItemOptions.pinCode,
              ],
              listInputItemOptionsWithSearch: [
                ListInputItemOptionsWithSearch.customers,
              ],
            }}
            SiftScreenType={SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS}
          />
        </div>
        <AppliedSiftFilterView
          extraJSXElements={{
            left: [
              // <div
              //   className="schedule-report-button"
              //   onClick={() => {
              //     setDrawerOpen(true);
              //   }}
              // >
              //   <img src={SHARED_SVGS.ScheduleIcon} alt="" />
              //   <div
              //     style={theme.fontConfig.semiBold}
              //     className="schedule-report-text"
              //   >
              //     Schedule Report
              //   </div>
              // </div>,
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
              reportsData={newTableData ?? []}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={reportColumnConfig}
              startRecord={pagination?.startRecord}
              reportType={ReportType.CUSTOMER_PERFORMANCE_REPORT}
              setSelectedId={(id: string) => {
                setSelectedId(id);
                setIsCustomerDetailsDrawerOpen(true);
              }}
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
        <CustomerDetailsDrawer
          open={isCustomerDetailsDrawerOpen}
          closeDrawer={() => setIsCustomerDetailsDrawerOpen(false)}
          selectedId={selectedId}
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
