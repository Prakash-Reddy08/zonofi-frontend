import React, { useContext, useEffect, useState } from 'react';
import {
  TableSkeleton,
  ThemeContext,
  globalStyles,
  TogglePopUp,
  LinearGradientCard,
} from '@zonofi/shared';
import Header from './sections/header';
import './reports.scss';
import TableSection from './sections/table-section';
import {
  CustomerCfaReport,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  ListInputItemOptions,
  updateSearchKey,
  useAppSelector,
  useCustomerCfaReportMutation,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { SummaryCard } from './components/summary-card';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import { ReportSearchCard } from './components/reports-search-card';
import _ from 'lodash';

export const ReportsLayout = () => {
  const { theme } = useContext(ThemeContext);
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
  const [selectedCfaList, setSelectedCfaList] = useState<string[]>([]);
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [timeFrame, setTimeFrame] = useState<string>('Select Time');

  const workSpaceId = useAppSelector(getWorkspaceId);
  const currentUser = useAppSelector(useGetLoggedInUserType);

  const [sortBy, setSortBy] = useState('orderDate');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);

  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const [reportReq, reportResponse] = useCustomerCfaReportMutation();
  const [reportSearchReq, reportSearchResponse] =
    useCustomerCfaReportMutation();
  const [reportEnterhReq, reportEnterResponse] = useCustomerCfaReportMutation();
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [openCalender, setOpenCalender] = useState(false);

  const searchText = useAppSelector(getSearchKey);

  const renderSearchCard = (item: CustomerCfaReport, searchKey: string) => {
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

  const reportsData = {
    selectedCfaList: selectedCfaList,
    setSelectedCfaList: setSelectedCfaList,
    dateSelectionRange: dateSelectionRange,
    setDateSelectionRange: setDateSelectionRange,
    timeFrame: timeFrame,
    setTimeFrame: setTimeFrame,
  };

  const fetchReports = (type?: string) => {
    const payload = {
      startDate: moment(reportsData?.dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(reportsData?.dateSelectionRange?.endDate)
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
      slot:
        getSelectedIds(ListInputItemOptions.tags)[0] === '1'
          ? '12am to 1pm'
          : getSelectedIds(ListInputItemOptions.tags)[0] === '2'
          ? '1pm to 12am'
          : '',
      isSeller: currentUser === 'principal' ? true : false,
      ...(currentUser === 'principal'
        ? { cfaIds: getSelectedIds(ListInputItemOptions.cfaReports) }
        : { inviteIds: getSelectedIds(ListInputItemOptions.cfaCustomers) }),
    };
    const apiRequest =
      type === 'search'
        ? reportSearchReq
        : type === 'keyEnter'
        ? reportEnterhReq
        : reportReq;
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

  const summaryData = [
    currentUser === 'principal'
      ? {
          title: 'Total CFAs',
          value: reportResponse?.data?.totalCfas ?? 0,
          percentage: reportResponse?.data?.percentCfaIncrease ?? 0,
        }
      : {
          title: 'Total Customers',
          value: reportResponse?.data?.totalCustomers ?? 0,
          percentage: reportResponse?.data?.percentCustomersIncrease ?? 0,
        },
    {
      title: 'Total SKUs',
      value: reportResponse?.data?.totalSku ?? 0,
      percentage: reportResponse?.data?.percentSkuIncrease ?? 0,
    },
    {
      title: 'Total Orders',
      value: reportResponse?.data?.totalOrderCount ?? 0,
      percentage: reportResponse?.data?.percentTotalOrderValueIncrease ?? 0,
    },
    {
      title: 'Total Order Quantity',
      value: reportResponse?.data?.totalQuantity ?? 0,
      percentage: reportResponse?.data?.percentTotalQuantityIncrease ?? 0,
    },
    {
      title: 'Total Orders Amount',
      value: (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <div style={{ ...theme.fontConfig.semiBold, ...globalStyles.font20 }}>
            {getCalculatedAmount(
              reportResponse?.data?.totalOrderValue
                ? reportResponse?.data?.totalOrderValue?.toString()
                : '0'
            )}
          </div>
          <TogglePopUp
            heading={'Total Orders Amount'}
            value={
              getFormattedAmount(reportResponse?.data?.totalOrderValue) ?? '0'
            }
          />
        </div>
      ),
      percentage: reportResponse?.data?.percentTotalOrderValueIncrease ?? 0,
    },
  ];

  React.useEffect(() => {
    if (searchText?.length > 2) {
      setShowSearchCard(true);
      fetchReports('search');
    }
    if (searchText?.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  const listData =
    isSearchShow && reportEnterResponse?.isSuccess
      ? reportEnterResponse?.data?.data
      : reportResponse?.data?.data;

  return (
    <div className="report">
      {currentUser !== 'distributor' && (
        <>
          <Header
            reportsData={reportsData}
            setDateSelectionRange={setDateSelectionRange}
            lastUpdateAt={reportResponse?.data?.lastUpdatedAt ?? '-'}
          />
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            {summaryData?.map((data) => (
              <SummaryCard summaryData={data} />
            ))}
          </div>

          {/* <OrderCardSection /> */}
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
                  text:
                    currentUser === 'principal' ? 'All CFA’s' : 'All Customers',
                }}
                pagination={{
                  startRecord: isSearchShow
                    ? reportEnterResponse?.data?.startRecord
                    : reportResponse?.data?.startRecord ?? 0,
                  endRecord: isSearchShow
                    ? reportEnterResponse?.data?.endRecord
                    : reportResponse?.data?.endRecord ?? 0,
                  totalRecords: isSearchShow
                    ? reportEnterResponse?.data?.totalRecords
                    : reportResponse?.data?.totalRecords ?? 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo ?? 1,
                  lastPage:
                    Math.ceil(
                      isSearchShow
                        ? reportEnterResponse?.data?.totalRecords
                        : reportResponse?.data?.totalRecords / pageSize
                    ) ?? 20,
                  pageSize: pageSize ?? 20,
                  setPageSize: onSelectPage,
                }}
                search={{
                  renderSearchCard: renderSearchCard,
                  handleKeyEnter: handleKeyEnter,
                  showSearchCard: showSearchCard,
                  searchData: reportSearchResponse?.data?.data ?? [],
                  isLoading: reportSearchResponse?.isLoading,
                  onCancelSearch: () => dispatch(updateSearchKey('')),
                  placeholderText: 'Search by Product Title, SKU Code',
                }}
                filter={{
                  listInputItemOptions: [
                    ListInputItemOptions.tags,
                    currentUser === 'principal'
                      ? ListInputItemOptions.cfaReports
                      : ListInputItemOptions.cfaCustomers,
                  ],
                }}
                calendar={{
                  dateSelectionRange: reportsData.dateSelectionRange,
                  setDateSelectionRange: reportsData.setDateSelectionRange,
                  open: openCalender,
                  setOpen: setOpenCalender,
                }}
              />
            </div>
            <AppliedSmartFilterView />
            <div
              style={{
                height: '100vh',
                overflow: 'auto',
                position: 'relative',
                zIndex: -1,
              }}
            >
              {reportResponse.isLoading ? (
                <div style={{ height: '100vh', display: 'flex' }}>
                  <TableSkeleton columnCount={5} />
                </div>
              ) : (
                <TableSection
                  reportsData={listData ?? []}
                  setSortBy={setSortBy}
                  sortDirection={sortDirection}
                  setSortDirection={setSortDirection}
                />
              )}
            </div>
          </LinearGradientCard>
        </>
      )}
    </div>
  );
};
