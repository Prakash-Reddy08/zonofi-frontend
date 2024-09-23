import React, { useContext, useEffect, useState } from 'react';
import {
  TableSkeleton,
  ThemeContext,
  globalStyles,
  LinearGradientCard,
  SHARED_SVGS,
} from '@zonofi/shared';
import { ReportHeader } from '../report-header/report-header';
import { ReportList } from '../report-list/report-list';
import {
  ColumnConfig,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  ListInputItemOptions,
  updateSearchKey,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { ReportSummaryCard } from '../report-summary-card/report-summary-card';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { SchedulerDrawer } from '../scheduler-drawer/scheduler-drawer';
import { getFormattedAmount } from '@zonofi/common';
import { ReportSearchCard } from '../report-search-card/reports-search-card';
import _ from 'lodash';
import './styles.scss';
import { ReportType } from '../../model';

interface reportData {
  reportSearchData: any[];
  reportEnterData: any[];
  reportsData: any[];
}

interface isReportFetching {
  isSearchLoading: boolean;
  isEnterLoading: boolean;
  isDataLoading: boolean;
}

interface ReportApiRequest {
  reportApi: any;
  reportSearchApi: any;
  reportEnterApi: any;
}

interface SummaryData {
  title: string;
  value: any;
  percentage: any;
}

interface Pagination {
  startRecord: number;
  endRecord: number;
  totalRecords: number;
}

interface CustomReportLayoutProps {
  reportData: reportData;
  isReportFetching: isReportFetching;
  reportApiRequest: ReportApiRequest;
  summaryData: SummaryData[];
  lastUpdatedAt: string;
  pagination: Pagination;
  onEnterPagination: Pagination;
  heading: string;
  reportType: ReportType;
  columnConfig: Record<any, ColumnConfig>;
  additionalPayloadParams?: any;
  filters: ListInputItemOptions[];
}

export const CustomReportLayout: React.FC<CustomReportLayoutProps> = ({
  reportData,
  isReportFetching,
  reportApiRequest,
  summaryData,
  lastUpdatedAt,
  pagination,
  onEnterPagination,
  heading,
  reportType,
  columnConfig,
  additionalPayloadParams,
  filters,
}) => {
  const { theme } = useContext(ThemeContext);
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);

  const workSpaceId = useAppSelector(getWorkspaceId);
  const currentUser = useAppSelector(useGetLoggedInUserType);

  const [sortBy, setSortBy] = useState('orderDate');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);

  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [openCalender, setOpenCalender] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const searchText = useAppSelector(getSearchKey);

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <ReportSearchCard
        productTitle={item?.productname}
        orderDate={item?.orderdate}
        skuCode={item?.sku}
        orderQty={item?.totalqty}
        orderAmount={getFormattedAmount(Number(item?.totalvalue) / 100)}
        cfaName={item?.cfaname}
        enableDivider={true}
      />
    );
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const dateSelectionRange_ = {
    dateSelectionRange: dateSelectionRange,
    setDateSelectionRange: setDateSelectionRange,
  };

  const fetchReports = (type?: string) => {
    const payload = {
      startDate: moment(dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
      sellerWorkspaceId: workSpaceId,
      pageSize: pageSize,
      pageNumber: pageNo,
      sortBy: sortBy,
      ...(type === 'search' || type === 'keyEnter'
        ? { searchKey: searchText }
        : {}),
      sortDirection: sortDirection,
      ...(additionalPayloadParams ? { ...additionalPayloadParams } : {}),
      slot:
        getSelectedIds(ListInputItemOptions.tags)[0] === '1'
          ? '12am to 1pm'
          : getSelectedIds(ListInputItemOptions.tags)[0] === '2'
          ? '1pm to 12am'
          : '',
    };
    const apiRequest =
      type === 'search'
        ? reportApiRequest?.reportSearchApi
        : type === 'keyEnter'
        ? reportApiRequest?.reportEnterApi
        : reportApiRequest?.reportApi;
    apiRequest(payload);
  };

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  useEffect(() => {
    fetchReports();
  }, [
    dateSelectionRange,
    appliedFilters.listInputItem,
    workSpaceId,
    pageNo,
    pageSize,
    sortBy,
    sortDirection,
    reportType,
  ]);

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    fetchReports('keyEnter');
    setIsSearchShow(true);
  };

  React.useEffect(() => {
    if (searchText && searchText?.length > 2) {
      setShowSearchCard(true);
      fetchReports('search');
    }
    if (searchText?.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  const listData = isSearchShow
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  return (
    <div className="report">
      {currentUser !== 'distributor' && (
        <>
          {/* <ReportHeader
            dateSelectionRange={dateSelectionRange_}
            lastUpdateAt={lastUpdatedAt ?? '-'}
            reportType={reportType}
          /> */}
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            {summaryData?.map((data) => (
              <ReportSummaryCard summaryData={data} />
            ))}
          </div>
          <LinearGradientCard
            colors={Object.values(theme.table.linearGradient)}
            cardStyle={{
              flex: 1,
              borderRadius: 4,
              overflow: 'hidden',
              margin: 8,
              height: '100%',
            }}
          >
            <div
              style={{
                padding: '0px 16px',
              }}
            >
              <CustomHeader
                left={['heading']}
                right={['search', 'filter', 'calendar', 'break', 'pagination']}
                heading={{
                  text: heading,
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
              {/* {isReportFetching?.isDataLoading ||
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
              )} */}
            </div>
          </LinearGradientCard>
        </>
      )}
      {/* <SchedulerDrawer
        setDrawerOpen={setDrawerOpen}
        drawerOpen={drawerOpen}
        reportType={reportType}
        reportId={''}
        setViewSchedulersDrawerOpen={() => {}}
      /> */}
    </div>
  );
};

export default CustomReportLayout;
