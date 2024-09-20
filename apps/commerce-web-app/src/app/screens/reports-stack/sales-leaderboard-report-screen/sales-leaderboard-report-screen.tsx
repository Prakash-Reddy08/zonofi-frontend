import React from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Toast,
} from '@zonofi/seller-design-system';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import {
  CustomScrollFooter,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import {
  ReportHeader,
  ReportsBaseLayout,
  useReportsDataHook,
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
import './styles.scss';
import { TeamMemberDetailsDrawer } from '@zonofi/seller-components';

interface SalesLeaderboardReportScreenProps {}

export const SalesLeaderboardReportScreen: React.FC<
  SalesLeaderboardReportScreenProps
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
    reportColumnConfig,
    summaryFooterData,
    fetchTeamMember,
    teamMember,
    setOpenTeamDetailsDrawer,
    openTeamDetailsDrawer,
    setSelectedTab,
    selectedTab,
  } = useReportsDataHook({
    reportType: ReportType.SALES_LEADERBOARD_REPORT,
  });

  // console.log('teamMember', teamMember)

  return (
    <ReportsBaseLayout>
      <ReportHeader
        dateSelectionRange={{ dateSelectionRange, setDateSelectionRange }}
        lastUpdateAt={lastUpdatedAt ?? '-'}
        reportType={ReportType.SALES_LEADERBOARD_REPORT}
        reportHeadingLabel={'Sales Team Analysis'}
        sortBy={sortBy}
        sortDirection={sortDirection}
        pageSize={pageSize}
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
        <div className="sales-leaderboard-report-custom-header">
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
              placeholderText: 'Search by Sales Person Name',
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
        <div className="sales-leaderboard-report-table-view">
          {isReportFetching?.isDataLoading ||
          isReportFetching?.isEnterLoading ? (
            <div className="sales-leaderboard-report-table-loading-view">
              <TableSkeleton columnCount={5} />
            </div>
          ) : listData?.length === 0 ? (
            <EmptyReportScreen />
          ) : (
            <ReportList
              reportsData={listData ?? []}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={reportColumnConfig}
              fetchTeamMember={fetchTeamMember}
              setOpenTeamDetailsDrawer={setOpenTeamDetailsDrawer}
              startRecord={pagination?.startRecord}
            />
          )}
        </div>
        {listData && listData?.length > 0 && (
          <CustomScrollFooter content={summaryFooterData} />
        )}

        <SchedulerDrawer
          setDrawerOpen={setDrawerOpen}
          drawerOpen={drawerOpen}
          reportType={ReportType.SALES_LEADERBOARD_REPORT}
          reportHeadingLabel={'Sales Team Analysis'}
          reportId={reportId}
          selectedSchedule={selectedSchedule}
          setViewSchedulersDrawerOpen={setViewSchedulersDrawerOpen}
          setSuccessModal={setSuccessModal}
          setToastMsg={setToastMsg}
        />
        <ViewScheduler
          setDrawerOpen={setViewSchedulersDrawerOpen}
          drawerOpen={viewSchedulersDrawerOpen}
          reportType={ReportType.SALES_LEADERBOARD_REPORT}
          reportId={reportId}
          setCreateScheduleDrawerOpen={setDrawerOpen}
          setSelectedSchedule={setSelectedSchedule}
          setSuccessModal={setSuccessModal}
          reportHeadingLabel={'Sales Team Analysis'}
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
                className="sales-leaderboard-report-success-msg-heading"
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
                className="sales-leaderboard-report-success-msg-descreption"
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
        {teamMember && (
          <TeamMemberDetailsDrawer
            open={openTeamDetailsDrawer}
            setToastMessage={(toastObj) => {
              setToastMsg({
                toast: true,
                toastType: toastObj?.title,
                msg: toastObj?.message ?? '',
                title: toastObj?.title,
              });
            }}
            setToast={(val) => {
              setToastMsg({
                ...toastMsg,
                toast: val,
              });
            }}
            actionType={''}
            onClose={() => {
              setOpenTeamDetailsDrawer(false);
            }}
            teamMember={teamMember}
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
          />
        )}
      </ReportsTableLayout>
    </ReportsBaseLayout>
  );
};
