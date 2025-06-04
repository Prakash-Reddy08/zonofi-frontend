import { useReportCore } from '@zonofi/commerce-reports-stack';
import { convertUTCToIST } from '@zonofi/common';
import {
  EpochScreenType,
  getAppliedFilters,
  getAppliedFiltersByScreen,
  getConfigByTableKey,
  GetDynamicSegmentsDetailsRequest,
  getEpochRangeWithScreen,
  getSearchKey,
  getWorkspaceId,
  SiftScreenEnum,
  useAppSelector,
  useGetDynamicSegmentsDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import moment from 'moment';
import { useContext, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';

export const useDynamicSegmentsReportDetails = () => {
  const { theme } = useContext(ThemeContext);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.DYNAMIC_SEGMENTS_REPORTS_DETAILS)
  );
  const appliedFilters = useSelector(getAppliedFilters);
  const searchText = useAppSelector(getSearchKey);
  const [searchParams] = useSearchParams();
  const workspaceId = useAppSelector(getWorkspaceId);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('customerSegmentsReportConfig')
  );
  const segmentId = searchParams?.get('id');
  const segmentName = searchParams?.get('name');
  const [getDynamicSegmentsDetailsReq, getDynamicSegmentsDetailsRes] =
    useGetDynamicSegmentsDetailsMutation();
  const [getDynamicSegmentsDetailsEnterReq, getDynamicSegmentsDetailsEnterRes] =
    useGetDynamicSegmentsDetailsMutation();
  const [
    getDynamicSegmentsDetailsSearchReq,
    getDynamicSegmentsDetailsSearchRes,
  ] = useGetDynamicSegmentsDetailsMutation();

  const fetchReport = (type?: string) => {
    const fetchApi =
      type === 'search'
        ? getDynamicSegmentsDetailsSearchReq
        : type === 'enter'
        ? getDynamicSegmentsDetailsEnterReq
        : getDynamicSegmentsDetailsReq;

    const payload: GetDynamicSegmentsDetailsRequest = {
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        sellerWorkspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: pageSize,
        segmentIds: [segmentId],
        ...(type === 'search' || type === 'enter'
          ? { searchKey: searchText }
          : {}),
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      },
    };

    fetchApi({
      ...payload,
    });
  };

  const {
    showSearchedResults,
    showSearchCard,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    setDrawerOpen,
    drawerOpen,
    setViewSchedulersDrawerOpen,
    viewSchedulersDrawerOpen,
    setSelectedSchedule,
    selectedSchedule,
    setSuccessModal,
    successModal,
    setToastMsg,
    toastMsg,
    handleKeyEnter,
    isSearchShow,
  } = useReportCore({
    fetchReport,
    initialSortValue: 'totalOrders',
    SiftScreenType: SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS,
  });

  const reportData = {
    reportSearchData: getDynamicSegmentsDetailsSearchRes?.data?.customers || [],
    reportEnterData: getDynamicSegmentsDetailsEnterRes?.data?.customers || [],
    reportsData: getDynamicSegmentsDetailsRes?.data?.customers || [],
  };

  const lastUpdatedAt = '';
  // getDynamicSegmentsDetailsRes?.data?.updatedAt
  //   ? convertUTCToIST(getDynamicSegmentsDetailsRes?.data?.updatedAt)
  //   : '';

  const reportsData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const onEnterPagination = {
    startRecord: getDynamicSegmentsDetailsEnterRes.data?.startRecord ?? 0,
    endRecord: getDynamicSegmentsDetailsEnterRes.data?.endRecord ?? 20,
    totalRecords: getDynamicSegmentsDetailsEnterRes.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: getDynamicSegmentsDetailsRes?.data?.startRecord ?? 0,
    endRecord: getDynamicSegmentsDetailsRes?.data?.endRecord ?? 20,
    totalRecords: getDynamicSegmentsDetailsRes?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: getDynamicSegmentsDetailsSearchRes?.isLoading,
    isEnterLoading: getDynamicSegmentsDetailsEnterRes?.isLoading,
    isDataLoading: getDynamicSegmentsDetailsRes?.isLoading,
    isApiUninitialised: getDynamicSegmentsDetailsRes?.isUninitialized,
  };

  useEffect(() => {
    getDynamicSegmentsDetailsReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        sellerWorkspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: pageSize,
        segmentIds: [segmentId],
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      },
    });
  }, [segmentId, startDate, endDate]);

  return {
    segmentId,
    pageNo,
    pageSize,
    searchText,
    showSearchedResults,
    onEnterPagination,
    pagination,
    onSelectPage,
    setPageNo,
    handleKeyEnter,
    showSearchCard,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    setDrawerOpen,
    drawerOpen,
    setViewSchedulersDrawerOpen,
    viewSchedulersDrawerOpen,
    setSelectedSchedule,
    selectedSchedule,
    setSuccessModal,
    successModal,
    setToastMsg,
    toastMsg,
    reportColumnConfig,
    reportData,
    isSearchShow,
    reportsData,
    appliedFilters,
    isReportFetching,
    lastUpdatedAt,
    segmentName,
  };
};
