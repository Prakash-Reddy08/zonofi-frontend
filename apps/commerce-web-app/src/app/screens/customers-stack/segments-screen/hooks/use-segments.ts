import {
  EpochScreenType,
  SegmentListItem,
  getEpochRangeWithScreen,
  getNavigateFunctions,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, useReactTableCell } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import {
  useLazyGetAllSegmentsQuery,
} from '@zonofi/seller-rtk-store';
import { segmentsConfig } from '../../config/segments';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';

interface SegmentsHookProps {}

export const useSegments = () => {
  const [selectedTab, setSelectedTab] = useState(1);
  const tabs = [
    { tabName: 'Customers', tabIcon: SHARED_SVGS.CustomersTabIconComponent },
    { tabName: 'Dynamic Segments', tabIcon: SHARED_SVGS.dynamicSegment },
  ];
  const loggedInUser = useGetLoggedInUserType();
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const [popup, setPopup] = useState<boolean>(false);
  const [selectedAction, setSelectedAction] = useState('');
  const [openCalender, setOpenCalender] = useState(false);
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const navigate = useNavigate();

  const [getAllSegments, getAllSegmentsResponse] = useLazyGetAllSegmentsQuery();

  const dateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.SEGMENT_LIST)
  );


  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const fetchSegmentList = (searchText?: string) => {
    getAllSegments({
      sellerWorkspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      startDate: `${moment(dateSelectionRange?.startDate).format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      endDate: `${moment(dateSelectionRange?.endDate).format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      ...(searchText ? { searchKey: searchText } : {}),
    });
  };

  const handleKeyEnter = () => {
    if (searchText?.length > 0) {
      fetchSegmentList(searchText);
    }
  };

  useEffect(() => {
    fetchSegmentList();
  }, [dateSelectionRange, pageNo, pageSize]);


  const onClearSearch = () => {
    fetchSegmentList();
  }

  const goToCustomers = () => {
     navigateFunctions.navigateToCustomers();
  };

  const goToCreateSegment = () => {
    navigateFunctions.navigateToCreateSegment();
  };



  useEffect(() => {
    if (getAllSegmentsResponse?.isSuccess && getAllSegmentsResponse?.data) {
      setStartRecord(getAllSegmentsResponse?.data?.startRecord);
      setEndRecord(getAllSegmentsResponse?.data?.endRecord);
      setTotalCount(getAllSegmentsResponse?.data?.totalCount);
    }
  }, [getAllSegmentsResponse]);


  const segementsData = {
    data: getAllSegmentsResponse?.data?.segments,
    isLoading: getAllSegmentsResponse?.isFetching || getAllSegmentsResponse?.isLoading,
    isError: getAllSegmentsResponse?.isError
  };

  const columns = useReactTableCell(
    segmentsConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );


  useEffect(() => {
    if (selectedTab === 0) {
      goToCustomers()
    }
  },[selectedTab])


  return {
    tabs,
    setSelectedTab,
    selectedTab,
    totalCount,
    startRecord,
    endRecord,
    pageSize,
    pageNo,
    setPageNo,
    onSelectPage,
    handleKeyEnter,
    loggedInUser,
    popup,
    setPopup,
    selectedAction,
    setSelectedAction,
    segementsData,
    onClearSearch,
    columns,
    openCalender, 
    setOpenCalender,
    dateSelectionRange,
    goToCreateSegment,
    isSearchEntered: searchText?.length > 0,
    navigate
  };
};
