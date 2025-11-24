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
  SHARED_SVGS,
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
import { SuccessModal } from '@zonofi/commerce-common';
import './order-by-cfa-report-screen.scss';
import { useOrderByCfaReport } from './hooks/useOrderByCfaReport';

import React from 'react';
import { ProductDetailsDrawer } from '@zonofi/commerce-products-stack';

interface OrderByCFAReportScreenProps {}

export const OrderByCFAReportScreen: React.FC<
  OrderByCFAReportScreenProps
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
    isProductDetailsDrawerOpen,
    setIsProductDetailsDrawerOpen,
    selectedId,
    setSelectedId,
    sortBy,
  } = useOrderByCfaReport();

  return (
    <ReportsBaseLayout>
      <ReportHeader
        lastUpdateAt={lastUpdatedAt}
        sortBy={sortBy}
        sortDirection={sortDirection}
        reportType={ReportType.CFA_ORDER_REPORT}
        reportHeadingLabel={'Supply Tracker'}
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
                ListInputItemOptions.fulfillments,
                ListInputItemOptions.tags,
              ],
              listInputItemOptionsWithSearch: [
                ListInputItemOptionsWithSearch.customers,
              ],
            }}
            SiftScreenType={SiftScreenEnum.SUPPLY_TRACKER}
          />
        </div>
        {/* <AppliedSmartFilterView /> */}
        <AppliedSiftFilterView />
        <div className="order-by-cfa-report-table-view">
          {isReportFetching?.isDataLoading ||
          isReportFetching?.isEnterLoading ||
          isReportFetching?.isApiUninitialised ? (
            <div className="order-by-cfa-report-table-loading-view">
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
                setIsProductDetailsDrawerOpen(true);
              }}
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
        <ProductDetailsDrawer
          open={isProductDetailsDrawerOpen}
          closeDrawer={() => {
            setSelectedId('');
            setIsProductDetailsDrawerOpen(false);
          }}
          selectedId={Number(selectedId)}
          includeSku={false}
        />
      </ReportsTableLayout>
    </ReportsBaseLayout>
  );
};
