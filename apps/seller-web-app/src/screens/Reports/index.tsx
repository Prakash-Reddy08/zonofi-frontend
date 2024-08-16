import React, { useContext, useEffect, useState } from 'react';
import { TableSkeleton, ThemeContext, globalStyles } from '@zonofi/shared';
import Header from './sections/header';
import './reports.scss';
import TableSection from './sections/table-section';
import {
  getAppliedFilters,
  getSelectedFilterIds,
  getWorkspaceId,
  ListInputItemOptions,
  ReportsState,
  useAppSelector,
  useCustomerCfaReportMutation,
  useGetLoggedInUserType,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { SummaryCard } from './components/summary-card';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';

export const ReportsLayout = () => {
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
  const [selectedCfaList, setSelectedCfaList] = useState<string[]>([]);
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [timeFrame, setTimeFrame] = useState<string>('Select Time');

  const [cfaRequest] = useLazyGetAllLocationsQuery();
  const workSpaceId = useAppSelector(getWorkspaceId);
  const currentUser = useAppSelector(useGetLoggedInUserType);

  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const [reportReq, reportResponse] = useCustomerCfaReportMutation();
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [openCalender, setOpenCalender] = useState(false);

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

  useEffect(() => {
    reportReq({
      startDate: moment(reportsData?.dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(reportsData?.dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
      sellerWorkspaceId: workSpaceId,
      pageSize: pageSize,
      pageNo: pageNo,
      slot:
        getSelectedIds(ListInputItemOptions.tags)[0] === '1'
          ? '12am to 1pm'
          : getSelectedIds(ListInputItemOptions.tags)[0] === '2'
          ? '1pm to 12am'
          : '',
      cfaId: getSelectedIds(ListInputItemOptions.cfa)[0],
    });
  }, [appliedFilters.listInputItem, workSpaceId, pageNo, pageSize]);

  useEffect(() => {
    cfaRequest({
      workspaceId: workSpaceId,
      eitherOr: false,
    });
  }, []);

  const summaryData = [
    {
      title: 'Total CFAs',
      value: 0,
      percentage: 0,
    },
    {
      title: 'Total SKUs',
      value: reportResponse?.data?.totalSku,
      percentage: reportResponse?.data?.percentSkuIncrease,
    },
    {
      title: 'Total Orders',
      value: reportResponse?.data?.totalOrderCount,
      percentage: reportResponse?.data?.percentTotalOrderValueIncrease,
    },
    {
      title: 'Total Order Quantity',
      value: reportResponse?.data?.totalQuantity,
      percentage: reportResponse?.data?.percentTotalQuantityIncrease,
    },
    {
      title: 'Total Orders Amount',
      value: reportResponse?.data?.totalOrderValue,
      percentage: reportResponse?.data?.percentTotalOrderValueIncrease,
    },
  ];

  return (
    <div className="report">
      {currentUser !== 'distributor' && (
        <>
          <Header reportsData={reportsData} />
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
          <div className="table-section">
            <div
              style={{
                padding: '0px 16px',
              }}
            >
              <CustomHeader
                left={['heading']}
                right={['search', 'filter', 'calendar', 'break', 'pagination']}
                heading={{ text: 'All CFA’s' }}
                pagination={{
                  startRecord: reportResponse?.data?.startRecord ?? 0,
                  endRecord: reportResponse?.data?.endRecord ?? 0,
                  totalRecords: reportResponse?.data?.totalRecords ?? 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo ?? 1,
                  lastPage:
                    Math.ceil(reportResponse?.data?.totalRecords / pageSize) ??
                    20,
                  pageSize: pageSize ?? 20,
                  setPageSize: onSelectPage,
                }}
                search={{
                  placeholderText: 'Search',
                }}
                filter={{
                  listInputItemOptions: [
                    ListInputItemOptions.tags,
                    ListInputItemOptions.cfa,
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
            <div style={{ height: '100vh', overflow: 'auto' }}>
              {reportResponse.isLoading ? (
                <div style={{ height: '100vh', display: 'flex' }}>
                  <TableSkeleton columnCount={5} />
                </div>
              ) : (
                <TableSection reportsData={reportResponse?.data?.data ?? []} />
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
