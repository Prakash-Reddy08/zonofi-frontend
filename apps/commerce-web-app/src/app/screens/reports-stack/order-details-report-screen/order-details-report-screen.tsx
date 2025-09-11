import React from 'react';
import {
  AppliedSiftFilterView,
  AppliedSmartFilterView,
  CustomHeader,
  Toast,
} from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
  ListInputItemOptionsWithSearch,
  SiftScreenEnum,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  EmptyViewNew,
  SHARED_PNGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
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
import { SHARED_SVGS } from '@zonofi/shared';
import { SuccessModal } from '@zonofi/commerce-common';
import { useOrderDetailsReport } from './hooks/useOrderDetailsReport';
import './order-details-report-screen.scss';
import { CustomerDetailsDrawer } from '@zonofi/commerce-customers-stack';

interface OrderDetailsReportScreenProps {}

export const OrderDetailsReportScreen: React.FC<
  OrderDetailsReportScreenProps
> = () => {
  const {
    searchText,
    lastUpdatedAt,
    summaryData,
    isSearchShow,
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
    filters,
    tableData,
    sortBy,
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
    setIsCustomerDetailsDrawerOpen,
    isCustomerDetailsDrawerOpen,
    selectedId,
    setSelectedId,
    handleNavigate,
  } = useOrderDetailsReport();

  return (
    <ReportsBaseLayout>
      <ReportHeader
        lastUpdateAt={lastUpdatedAt}
        reportType={ReportType.ORDER_REPORT}
        reportHeadingLabel={'Order Report'}
        sortBy={sortBy}
        sortDirection={sortDirection}
        pageSize={pageSize}
        pageNo={pageNo}
      />
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        {summaryData?.map((data) => (
          <ReportSummaryCard summaryData={data} isShowPercentage={false} />
        ))}
      </div>
      <ReportsTableLayout>
        <div className="order-report-custom-header">
          <CustomHeader
            left={[]}
            right={['filter', 'break', 'pagination']}
            pagination={{
              startRecord: isSearchShow
                ? onEnterPagination?.startRecord
                : (pagination?.startRecord ?? 0),
              endRecord: isSearchShow
                ? onEnterPagination?.endRecord
                : (pagination?.endRecord ?? 0),
              totalRecords: isSearchShow
                ? onEnterPagination?.totalRecords
                : (pagination?.totalRecords ?? 0),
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
              placeholderText: 'Search by RefOrder Number',
            }}
            filter={{
              listInputItemOptionsWithSearch: [
                ListInputItemOptionsWithSearch.customers,
              ],
              listInputItemOptions: [
                ListInputItemOptions.cfa,
                ListInputItemOptions.salesmen,
              ],
            }}
            SiftScreenType={SiftScreenEnum.ORDER_DETAILS_REPORT}
          />
        </div>
        <AppliedSiftFilterView />
        {/* <AppliedSmartFilterView /> */}
        <div className="order-report-table-view">
          {isReportFetching?.isDataLoading ||
          isReportFetching?.isEnterLoading ||
          isReportFetching?.isApiUninitialised ? (
            <div className="order-report-table-loading-view">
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
              setSelectedId={(id: string) => {
                setSelectedId(id);
                setIsCustomerDetailsDrawerOpen(true);
              }}
              handleNavigate={handleNavigate}
            />
          )}
        </div>
        <SchedulerDrawer
          setDrawerOpen={setDrawerOpen}
          drawerOpen={drawerOpen}
          reportType={ReportType.ORDER_REPORT}
          reportId={reportId}
          reportHeadingLabel={'Order Report'}
          selectedSchedule={selectedSchedule}
          setViewSchedulersDrawerOpen={setViewSchedulersDrawerOpen}
          setSuccessModal={setSuccessModal}
          setToastMsg={setToastMsg}
        />
        <ViewScheduler
          setDrawerOpen={setViewSchedulersDrawerOpen}
          drawerOpen={viewSchedulersDrawerOpen}
          reportType={ReportType.ORDER_REPORT}
          reportId={reportId}
          setCreateScheduleDrawerOpen={setDrawerOpen}
          setSelectedSchedule={setSelectedSchedule}
          setSuccessModal={setSuccessModal}
          reportHeadingLabel={'Order Report'}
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
              <span
                className="order-report-success-msg-heading"
                style={{
                  ...theme.fontConfig.semiBold,
                }}
              >
                {successModal.heading}
              </span>
              <span
                style={{
                  ...theme.fontConfig.regular,
                }}
                className="order-report-success-msg-descreption"
              >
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
