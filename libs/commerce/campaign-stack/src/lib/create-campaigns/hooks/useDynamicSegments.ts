import {
  getNavigateFunctions,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  getActionToastData,
  ScreenNameEnums,
  CampaignDataProps,
  useLazyGetAllGroupsQuery,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import { useLazyGetAllSegmentsQuery } from '@zonofi/seller-rtk-store';
import { dynamicSegmentsConfig } from '../configs/dynamic-segments';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import { convertUTCtoISTISOString } from '@zonofi/common';
import {
  useReactTableCell,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';

interface DynamicSegmentsProps {
  onChange: (key: string, val: any) => void;
  dynamicSegmentIds?: string[];
  selectedTab?: number;
}

export const useDynamicSegments = (props: DynamicSegmentsProps) => {
  const { onChange, dynamicSegmentIds, selectedTab } = props;
  const {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    pageNo,
  } = useUserViewPreferenceUtils(ScreenNameEnums.DYNAMIC_SEGMENTS_LIST);

  const tabs = [
    {
      tabName: 'Dynamic Segments',
      // tabIcon: SHARED_SVGS.dynamicSegment,
      tabWidth: 195,
    },
    {
      tabName: 'Algorithm',
      // tabIcon: SHARED_SVGS.AlgorithmIconComponent,
      tabWidth: 148,
    },
    {
      tabName: 'Segments',
      // tabIcon: SHARED_SVGS.SegmentsTabIcon,
      tabWidth: 145,
    },
    {
      tabName: 'Routes',
      // tabIcon: SHARED_SVGS.GroupTabIconComponent,
      tabWidth: 110,
    },
    {
      tabName: 'Life Cycles',
      // tabIcon: SHARED_SVGS.GroupTabIconComponent,
      tabWidth: 150,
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
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const navigate = useNavigate();

  const [getAllSegments, getAllSegmentsResponse] = useLazyGetAllGroupsQuery();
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
      customerGroupTypes: ['DYNAMIC_SEGMENT'],
      automationType: selectedTab === 0 ? 'RULE' : 'ALGO',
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
    });
  };

  const handleKeyEnter = () => {
    if (searchText && searchText?.length > 0) {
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
  }, [getUserViewPreferenceResponse, dateRange, pageNo, pageSize, selectedTab]);

  const onClearSearch = () => {
    fetchSegmentList();
  };

  const goToCustomers = () => {
    navigateFunctions.navigateToCustomers();
  };

  const goToCreateSegment = () => {
    navigateFunctions.navigateToCreateSegment();
  };

  const currentPageIds =
    getAllSegmentsResponse?.data?.[0]?.rootCustomerGroups?.map(
      (item) => item?.id
    ) || [];

  const checkboxData = {
    checkboxIcon: (() => {
      if (!dynamicSegmentIds?.length) {
        return SVGS.DefaultCheck;
      }
      const currentPageSelectedCount = currentPageIds.filter((id) =>
        dynamicSegmentIds?.includes(id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SVGS.DefaultCheck;
      }
      if (currentPageSelectedCount === currentPageIds.length) {
        return SVGS.Checked;
      }
      return SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      if (currentPageIds?.every((id) => dynamicSegmentIds?.includes(id))) {
        // Deselect only the products from current page
        const newSelectedIds = dynamicSegmentIds?.filter(
          (id) => !currentPageIds?.includes(id)
        );
        onChange('dynamicSegmentIds', newSelectedIds);
      } else {
        // Add current page products to existing selection
        const newSelectedIds = [
          ...(dynamicSegmentIds ?? []),
          ...currentPageIds,
        ];

        onChange('dynamicSegmentIds', newSelectedIds);
      }
    },
  };

  useEffect(() => {
    if (getAllSegmentsResponse?.isSuccess && getAllSegmentsResponse?.data) {
      setStartRecord(getAllSegmentsResponse?.data?.[0]?.startRecord);
      setEndRecord(getAllSegmentsResponse?.data?.[0]?.endRecord);
      setTotalCount(getAllSegmentsResponse?.data?.[0]?.totalCount);
    }
  }, [getAllSegmentsResponse]);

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
      )[0]?.segmentLastRefreshedAt ?? '';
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

  const updatedConfig = dynamicSegmentsConfig;
  updatedConfig.refreshedOn = {
    ...updatedConfig.refreshedOn,
    headerExtra: {
      type: 'info',
      details: timeLeftforRefresh,
      title: '',
    },
  };
  const columns = useReactTableCell(
    updatedConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  return {
    tabs,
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
    isSearchEntered: searchText && searchText?.length > 0,
    navigate,
    showSuccessModal,
    setShowSuccessModal,
    actionToastData,
    warningModal,
    setWarningModal,
    updatePreferences,
    getUserViewPreferenceResponse,
  };
};
