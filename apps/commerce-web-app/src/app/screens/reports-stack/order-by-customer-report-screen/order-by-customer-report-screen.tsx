import {
  AppliedSmartFilterView,
  CustomHeader,
  Toast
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
  SchedulerDrawer,
  ViewScheduler,
} from 'commerce/reports-stack';
import { SHARED_SVGS } from '@zonofi/shared';

import React from 'react';
import { SuccessModal } from '@zonofi/commerce-common';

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
        calendar={{
          dateSelectionRange: dateSelectionRange,
          setDateSelectionRange: setDateSelectionRange,
          open: openCalender,
          setOpen: setOpenCalender,
        }}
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
            right={[
              'search',
              'filter',
              'calendar',
              'scheduler',
              'break',
              'pagination',
            ]}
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
            filter={{ listInputItemOptions: filters }}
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
        <SchedulerDrawer
          setDrawerOpen={setDrawerOpen}
          drawerOpen={drawerOpen}
          reportType={'Customer'}
          reportId={reportId}
          selectedSchedule={selectedSchedule}
          setViewSchedulersDrawerOpen={setViewSchedulersDrawerOpen}
          setSuccessModal={setSuccessModal}
          setToastMsg={setToastMsg}
        />
        <ViewScheduler
          setDrawerOpen={setViewSchedulersDrawerOpen}
          drawerOpen={viewSchedulersDrawerOpen}
          reportType={'Customer'}
          reportId={reportId}
          setCreateScheduleDrawerOpen={setDrawerOpen}
          setSelectedSchedule={setSelectedSchedule}
          setSuccessModal={setSuccessModal}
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
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '20px',
                  color: '#414854',
                  marginBottom: '18px',
                }}
              >
                {successModal.heading}
              </span>
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '16px',
                  color: '#414854',
                }}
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
