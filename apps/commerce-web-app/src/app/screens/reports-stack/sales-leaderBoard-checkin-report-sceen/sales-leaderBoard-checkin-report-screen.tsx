import React from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Toast,
} from '@zonofi/seller-design-system';
import {
  clearAppliedFilter,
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
import { SuccessModal } from '@zonofi/commerce-common';
import './sales-leaderBoard-checkin-report-screen.scss';
import { useSalesLeaderboardCheckinReport } from './hooks/useSalesLeaderboardCheckinReport';
import { isEmpty } from 'lodash';
import { ZoButton } from '@zonofi/zo-components';

interface SalesLeaderboardReportScreenProps {}

export const SalesLeaderBoardCheckInReportScreen: React.FC<
  SalesLeaderboardReportScreenProps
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
    reportClockInColumnConfig,
    fetchTeamMember,
    teamMember,
    setOpenTeamDetailsDrawer,
    openTeamDetailsDrawer,
    setSelectedTab,
    selectedTab,
    appliedFilters,
  } = useSalesLeaderboardCheckinReport();

  console.log('tableData', tableData);

  return (
    <ReportsBaseLayout>
      <ReportHeader
        lastUpdateAt={lastUpdatedAt}
        reportType={ReportType.SALES_LEADERBOARD_REPORT}
        reportHeadingLabel={'Sales Team Clockin Report'}
        sortBy={sortBy}
        sortDirection={sortDirection}
        pageSize={pageSize}
        totalRecords={
          isSearchShow
            ? onEnterPagination?.totalRecords
            : pagination?.totalRecords ?? 0
        }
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
            right={['filter', 'break', 'pagination']}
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
              renderSearchCard: () => null,
              handleKeyEnter: handleKeyEnter,
              showSearchCard: showSearchCard,
              searchData: reportData?.reportSearchData ?? [],
              isLoading: isReportFetching?.isSearchLoading,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText: 'Search by Sales Person Name',
            }}
          />
        </div>
        <AppliedSmartFilterView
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
        <div className="sales-leaderboard-report-table-view">
          {isReportFetching?.isDataLoading ||
          isReportFetching?.isEnterLoading ||
          isReportFetching?.isApiUninitialised ? (
            <div className="sales-leaderboard-report-table-loading-view">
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
              columnConfig={reportClockInColumnConfig}
              fetchTeamMember={fetchTeamMember}
              setOpenTeamDetailsDrawer={setOpenTeamDetailsDrawer}
              startRecord={pagination?.startRecord}
              reportType={ReportType.SALES_LEADERBOARD_REPORT}
            />
          )}
        </div>
        {/* {tableData && tableData?.length > 0 && (
          <CustomScrollFooter content={summaryFooterData} />
        )} */}

        <SchedulerDrawer
          setDrawerOpen={setDrawerOpen}
          drawerOpen={drawerOpen}
          reportType={ReportType.SALES_LEADERBOARD_REPORT}
          reportHeadingLabel={'Sales Team Clockin Report'}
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
          reportHeadingLabel={'Sales Team Clockin Report'}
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
        {/* {teamMember && (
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
        )} */}
      </ReportsTableLayout>
    </ReportsBaseLayout>
  );
};
