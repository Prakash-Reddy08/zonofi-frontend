import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import {
  DateSelectionRange,
  ListInputItemOptions,
  getAppliedFilters,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  useAppSelector,
  useCustomerCfaReportMutation,
  Scheduler,
} from '@zonofi/seller-rtk-store';
import { ToastType } from '@zonofi/commerce-design-system';
import {
  Theme,
  ThemeContext,
  TogglePopUp,
  getFormattedDate,
  globalStyles,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import * as React from 'react';
import { useState, useEffect } from 'react';
import ReportSearchCard from '../report-search-card/reports-search-card';

interface successModal {
  successMsg: string;
  heading: string;
  open: boolean;
}

export interface IReportsDataHookProps {
  reportType: string;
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

interface reportData {
  reportSearchData: any[];
  reportEnterData: any[];
  reportsData: any[];
}

export interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
}

interface ReportDataHookReturnInterface {
  lastUpdatedAt: string;
  dateSelectionRange: any;
  setDateSelectionRange: (val: any) => void;
  summaryData: any;
  isSearchShow: boolean;
  onEnterPagination: any;
  pagination: any;
  pageNo: number;
  setPageNo: (val: number) => void;
  pageSize: number;
  onSelectPage: (pageSize: number) => void;
  renderSearchCard: any;
  handleKeyEnter: () => void;
  showSearchCard: boolean;
  reportData: reportData;
  isReportFetching: isReportFetching;
  openCalender: boolean;
  setOpenCalender: (val: boolean) => void;
  filters: any;
  listData: any[];
  sortBy: string;
  setSortBy: (val: string) => void;
  sortDirection: string;
  setSortDirection: (val: string) => void;
  setDrawerOpen: (val: boolean) => void;
  setViewSchedulersDrawerOpen: (val: boolean) => void;
  viewSchedulersDrawerOpen: boolean;
  drawerOpen: boolean;
  theme: Theme;
  reportId: string;
  selectedSchedule: Scheduler | undefined;
  setSelectedSchedule: (val: Scheduler | undefined) => void;
  setSuccessModal: React.Dispatch<successModal>;
  successModal: successModal;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  toastMsg: TostMsg;
}

export function useReportsDataHook(
  props: IReportsDataHookProps
): ReportDataHookReturnInterface {
  const { reportType } = props;

  const { theme } = React.useContext(ThemeContext);
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
  const [dateSelectionRange, setDateSelectionRange] =
    React.useState(defaultInitialDates);

  const workSpaceId = useAppSelector(getWorkspaceId);

  const [sortBy, setSortBy] = useState('orderdate');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);

  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [openCalender, setOpenCalender] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [viewSchedulersDrawerOpen, setViewSchedulersDrawerOpen] =
    useState(false);
  const searchText = useAppSelector(getSearchKey);
  const [selectedSchedule, setSelectedSchedule] = useState<Scheduler>();
  const [successModal, setSuccessModal] = useState<successModal>({
    successMsg: '',
    heading: '',
    open: false,
  });

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const dateSelectionRange_ = {
    dateSelectionRange: dateSelectionRange,
    setDateSelectionRange: setDateSelectionRange,
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const [reportReq, reportResponse] = useCustomerCfaReportMutation();
  const [reportSearchReq, reportSearchResponse] =
    useCustomerCfaReportMutation();
  const [reportEnterhReq, reportEnterResponse] = useCustomerCfaReportMutation();

  const reportApiRequest = {
    reportApi: reportReq,
    reportSearchApi: reportSearchReq,
    reportEnterApi: reportEnterhReq,
  };

  const reportData = {
    reportSearchData: reportSearchResponse?.data?.data ?? [],
    reportEnterData: reportEnterResponse?.data?.data ?? [],
    reportsData: reportResponse?.data?.data ?? [],
  };

  const isReportFetching = {
    isSearchLoading: reportSearchResponse?.isLoading,
    isEnterLoading: reportEnterResponse?.isLoading,
    isDataLoading: reportResponse?.isLoading,
  };

  const pagination = {
    startRecord: reportResponse?.data?.startRecord,
    endRecord: reportResponse?.data?.endRecord,
    totalRecords: reportResponse?.data?.totalRecords,
  };

  const onEnterPagination = {
    startRecord: reportEnterResponse?.data?.startRecord,
    endRecord: reportEnterResponse?.data?.endRecord,
    totalRecords: reportEnterResponse?.data?.totalRecords,
  };

  const additionalPayloadParams = {
    isSeller: reportType === 'CFA' ? true : false,
    ...(reportType === 'CFA'
      ? { cfaIds: getSelectedIds(ListInputItemOptions.cfaReports) }
      : { inviteIds: getSelectedIds(ListInputItemOptions.cfaCustomers) }),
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
      dispatchFilters:
        _.isEmpty(getSelectedIds(ListInputItemOptions.tags)) &&
        _.isEmpty(getSelectedIds(ListInputItemOptions.cfaCustomers)),
      ...(type === 'search' || type === 'keyEnter'
        ? { searchKey: searchText }
        : {}),
      orderBy: [
        {
          column: sortBy,
          order: sortDirection,
        },
      ],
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
    'reportType',
  ]);

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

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

  const summaryData = [
    reportType === 'CFA'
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
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.displayFlex,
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

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    fetchReports('keyEnter');
    setIsSearchShow(true);
  };

  const filters = [
    ListInputItemOptions.tags,
    reportType === 'CFA'
      ? ListInputItemOptions.cfaReports
      : ListInputItemOptions.cfaCustomers,
  ];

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

  return {
    dateSelectionRange: dateSelectionRange,
    lastUpdatedAt: reportResponse?.data?.lastUpdatedAt || '',
    reportId: reportResponse?.data?.reportId || '',
    summaryData,
    isSearchShow,
    setDateSelectionRange,
    onEnterPagination,
    pagination,
    pageNo,
    setPageNo,
    pageSize,
    onSelectPage,
    renderSearchCard,
    handleKeyEnter,
    showSearchCard,
    reportData,
    isReportFetching,
    setOpenCalender,
    openCalender,
    filters,
    listData,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    setDrawerOpen,
    drawerOpen,
    setViewSchedulersDrawerOpen,
    viewSchedulersDrawerOpen,
    theme,
    setSelectedSchedule,
    selectedSchedule,
    setSuccessModal,
    successModal,
    setToastMsg,
    toastMsg,
  };
}
