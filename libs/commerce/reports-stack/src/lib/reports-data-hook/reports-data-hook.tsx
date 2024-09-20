import { getFormattedAmount } from '@zonofi/common';
import {
  ListInputItemOptions,
  getAppliedFilters,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  useAppSelector,
  Scheduler,
  ColumnConfig,
  useLazyGetChannelMembersSentInviteQuery,
  TeamMember,
} from '@zonofi/seller-rtk-store';
import { ToastType } from '@zonofi/commerce-design-system';
import { Theme, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import * as React from 'react';
import { useState, useEffect } from 'react';
import { ReportSearchCard } from '../report-search-card/reports-search-card';
import { useReportsApiHook } from '../report-api-hook/report-api-hook';
import { ReportType } from '../../model';

interface successModal {
  successMsg: string;
  heading: string;
  open: boolean;
}

export interface IReportsDataHookProps {
  reportType: ReportType;
}

interface isReportFetching {
  isSearchLoading: boolean;
  isEnterLoading: boolean;
  isDataLoading: boolean;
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
  reportColumnConfig: Record<any, ColumnConfig> | undefined;
  summaryFooterData: {
    title: string;
    value: any;
    color?: string;
  }[];
  fetchTeamMember: (teamMemberId: string) => void;
  teamMember?: TeamMember;
  openTeamDetailsDrawer: boolean;
  setOpenTeamDetailsDrawer: (val: boolean) => void;
  setSelectedTab: (val: number) => void;
  selectedTab: number;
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

  const [fetchTeamMembers, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [openTeamDetailsDrawer, setOpenTeamDetailsDrawer] =
    useState<boolean>(false);

  const workSpaceId = useAppSelector(getWorkspaceId);

  const sortBy_ = {
    [ReportType.SALES_LEADERBOARD_REPORT]: 'date',
    [ReportType.CFA_ORDER_REPORT]: 'orderdate',
    [ReportType.INVOICE_REPORT]: 'invoiceDate',
    [ReportType.ORDER_REPORT]: 'orderdate',
    [ReportType.PRODUCT_PERFORMANCE_REPORT]: 'orderdate',
    [ReportType.CUSTOMER_PERFORMANCE_REPORT]: 'orderdate',
    [ReportType.CUSTOMER_ORDER_REPORT]: 'orderdate',
  }
  const [sortBy, setSortBy] = useState(sortBy_[reportType]);
  const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [openCalender, setOpenCalender] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [viewSchedulersDrawerOpen, setViewSchedulersDrawerOpen] =
    useState(false);
  const [inviteId, setInviteId] = useState('');
  const searchText = useAppSelector(getSearchKey);
  const [selectedSchedule, setSelectedSchedule] = useState<Scheduler>();
  const [successModal, setSuccessModal] = useState<successModal>({
    successMsg: '',
    heading: '',
    open: false,
  });
  const workspaceId = useAppSelector(getWorkspaceId);

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });
  const [selectedTab, setSelectedTab] = useState(0);
  const dateSelectionRange_ = {
    dateSelectionRange: dateSelectionRange,
    setDateSelectionRange: setDateSelectionRange,
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };



  const fetchTeamMember = (inviteId: string) => {
    setInviteId(inviteId);
    fetchTeamMembers({
      workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
    });
  };

  const teamMember = React.useMemo(
    () => teamMemberResponse?.data?.find(
      (x) => x?.id === inviteId
    ),
    [teamMemberResponse]
  );

   
  const {
    reportApiRequest,
    reportData,
    isReportFetching,
    pagination,
    onEnterPagination,
    lastUpdatedAt,
    reportId,
    summaryData,
    reportColumnConfig,
    summaryFooterData,
  } = useReportsApiHook({ reportType });

  const additionalPayloadParams = {
    ...(reportType === ReportType.CFA_ORDER_REPORT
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
      pageNo: pageNo,
      ...(reportType === ReportType.CFA_ORDER_REPORT ? {  isSeller: true} : {}),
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
      filters: {
        ...(additionalPayloadParams ? { ...additionalPayloadParams } : {}),
      },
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
    apiRequest && apiRequest(payload);
  };;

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

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    fetchReports('keyEnter');
    setIsSearchShow(true);
  };

  const filters = [
    ListInputItemOptions.tags,
    reportType === ReportType.CFA_ORDER_REPORT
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
    lastUpdatedAt: lastUpdatedAt || '',
    reportId: reportId || '',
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
    reportColumnConfig,
    summaryFooterData,
    fetchTeamMember,
    teamMember,
    setOpenTeamDetailsDrawer,
    openTeamDetailsDrawer,
    setSelectedTab,
    selectedTab,
  };
}
