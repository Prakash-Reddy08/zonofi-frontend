import {
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useDeleteSegmentMutation,
  getActionToastData,
  updateActionToastData,
  dispatch,
  MultiToastType,
  ScreenNameEnums,
  useLazyGetAllGroupsQuery,
  useDeleteGroupMutation,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import { segmentsConfig } from '../../config/segments';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import { convertUTCtoISTISOString } from '@zonofi/common';
import {
  useNavigationService,
  useReactTableCell,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';

interface SegmentsHookProps {}

export const useSegments = () => {
  const [selectedTab, setSelectedTab] = useState(2);
  const {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    pageNo,
  } = useUserViewPreferenceUtils(ScreenNameEnums.DYNAMIC_SEGMENTS_LIST);

  const tabs = [
    {
      tabName: 'Customers',
      // tabIcon: SHARED_SVGS.CustomersTabIconComponent,
      // tabWidth: 145,
    },
    {
      tabName: 'Groups',
      // tabIcon: SHARED_SVGS.GroupTabIconComponent,
      // tabWidth: 110,
    },
    {
      tabName: 'Dynamic Segments',
      // tabIcon: SHARED_SVGS.dynamicSegment,
      // tabWidth: 195,
    },
  ];
  const loggedInUser = useGetLoggedInUserType();
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const [popup, setPopup] = useState<boolean>(false);
  const [selectedAction, setSelectedAction] = useState('');
  const [openCalender, setOpenCalender] = useState(false);
  const navigateFunctions = useNavigationService();
  const navigate = useNavigate();

  const [getAllSegments, getAllSegmentsResponse] = useLazyGetAllGroupsQuery();
  const [deleteSegment, deleteSegmentResponse] = useDeleteGroupMutation();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const actionToastData = useAppSelector(getActionToastData);

  //   const dateSelectionRange = useAppSelector(
  //     getEpochRangeWithScreen(EpochScreenType.SEGMENT_LIST)
  //   );
  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
    varient: '',
  });
  const { pageSize, dateRange } = useMemo(() => {
    const { pageNo, pageSize, dateRange } = userViewPreference;
    return {
      pageNo: pageNo || 1,
      pageSize: pageSize || 10,
      dateRange: {
        startDate: dateRange?.startDate
          ? new Date(dateRange?.startDate)
          : undefined,
        endDate: dateRange?.endDate ? new Date(dateRange?.endDate) : undefined,
      },
    };
  }, [userViewPreference]);
  const onSelectPage = (pageSize: number) => {
    updatePreferences({ pageSize, pageNo: 1 });
  };

  const fetchSegmentList = (searchText?: string) => {
    getAllSegments({
      sellerWorkspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,

      ...(dateRange?.startDate
        ? {
            startDate: `${moment(dateRange?.startDate).format(
              'YYYY-MM-DD'
            )} 00:00:00`,
          }
        : {}),
      ...(dateRange?.endDate
        ? {
            endDate: `${moment(dateRange?.endDate).format(
              'YYYY-MM-DD'
            )} 23:59:59`,
          }
        : {}),
      ...(searchText ? { searchKey: searchText } : {}),
      customerGroupTypes: ['DYNAMIC_SEGMENT'],
    });
  };

  const handleKeyEnter = () => {
    if (searchText?.length > 0) {
      fetchSegmentList(searchText);
    }
  };
  useEffect(() => {
    getPreferences();
  }, []);
  useEffect(() => {
    if (!getUserViewPreferenceResponse.isFetching) {
      fetchSegmentList();
    }
  }, [getUserViewPreferenceResponse, dateRange, pageNo, pageSize]);

  const onClearSearch = () => {
    fetchSegmentList();
  };

  const goToCustomers = () => {
    navigateFunctions.navigateToCustomers();
  };

  const goToCreateSegment = () => {
    navigateFunctions.navigateToCreateSegment();
  };

  useEffect(() => {
    if (getAllSegmentsResponse?.isSuccess && getAllSegmentsResponse?.data) {
      setStartRecord(getAllSegmentsResponse?.data?.[0]?.startRecord);
      setEndRecord(getAllSegmentsResponse?.data?.[0]?.endRecord);
      setTotalCount(getAllSegmentsResponse?.data?.[0]?.totalCount);
    }
  }, [getAllSegmentsResponse]);

  useEffect(() => {
    if (deleteSegmentResponse?.isSuccess) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Segment Deleted!',
          description: 'The segment has been successfully deleted',
          type: MultiToastType.SUCCESS,
        })
      );
      fetchSegmentList();
    }
  }, [deleteSegmentResponse]);

  const segementsData = {
    data: getAllSegmentsResponse?.data?.[0]?.rootCustomerGroups,
    isLoading:
      getAllSegmentsResponse?.isFetching || getAllSegmentsResponse?.isLoading,
    isError: getAllSegmentsResponse?.isError,
  };
  const timeLeftforRefresh = useMemo(() => {
    const LastRefreshedAt =
      getAllSegmentsResponse?.data?.[0]?.rootCustomerGroups?.filter(
        (x) => !_.isNull(x?.segmentLastRefreshedAt)
      )[0]?.segmentLastRefreshedAt;
    const currentDatewithTime = new Date();
    const lastRefreshedDate = new Date(
      convertUTCtoISTISOString(LastRefreshedAt)
    );
    const nextRefreshedAt = new Date(
      lastRefreshedDate.getTime() + 12 * 60 * 60 * 1000
    );
    const timeLeftForRefresh =
      nextRefreshedAt.getTime() - currentDatewithTime.getTime();
    if (timeLeftForRefresh <= 0) {
      return 'The next refresh is scheduled soon.';
    } else {
      const hours = Math.floor(timeLeftForRefresh / (1000 * 60 * 60));
      const minutes = Math.floor(
        (timeLeftForRefresh % (1000 * 60 * 60)) / (1000 * 60)
      );
      return `The next refresh is scheduled in ${hours} hours and ${minutes} minutes.`;
    }
  }, [getAllSegmentsResponse]);

  const updatedConfig = segmentsConfig;
  updatedConfig.refreshedOn = {
    ...updatedConfig.refreshedOn,
    headerExtra: {
      type: 'info',
      details: timeLeftforRefresh,
      title: '',
    },
  };
  const columns = useReactTableCell(updatedConfig);

  const onDeleteSegment = (groupId: string) => {
    deleteSegment({
      sellerWorkspaceId: workspaceId,
      groupId: groupId,
    });
  };

  const goToGroupSegments = () => {
    navigateFunctions.navigateToGroupSegments();
  };

  useEffect(() => {
    if (selectedTab === 0) {
      dispatch(updateActionToastDataVisibility(false));
      goToCustomers();
    } else if (selectedTab === 1) {
      dispatch(updateActionToastDataVisibility(false));
      goToGroupSegments();
    }
  }, [selectedTab]);

  return {
    tabs,
    setSelectedTab,
    selectedTab,
    totalCount,
    startRecord,
    endRecord,
    pageSize,
    pageNo,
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
    dateRange,
    goToCreateSegment,
    isSearchEntered: searchText?.length > 0,
    navigate,
    onDeleteSegment,
    showSuccessModal,
    setShowSuccessModal,
    actionToastData,
    warningModal,
    setWarningModal,
    updatePreferences,
    getUserViewPreferenceResponse,
  };
};
