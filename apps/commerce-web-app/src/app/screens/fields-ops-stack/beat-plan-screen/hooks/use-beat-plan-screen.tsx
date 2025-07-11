import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllGroupsQuery,
  useLazyGetBeatPlanByRouteQuery,
  useLazyGetBeatPlanByTeamMemberQuery,
  useLazyGetChannelMembersSentInviteQuery,
  CustomerGroupListItem,
  FolderItem,
  getPaginationKey,
  getSearchKey,
  BeatPlanViewType,
  EpochScreenType,
  getEpochRangeWithScreen,
  ScreenNameEnums,
  getNavigateFunctions,
  useDeleteBeatPlanMutation,
  getActionToastData,
  updateActionToastData,
  dispatch,
  MultiToastType,
  updateSearchActive,
  useGetBeatPlansMutation,
} from '@zonofi/seller-rtk-store';
import {
  useReactTableCell,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment, { Moment } from 'moment';
import { useEffect, useMemo, useState } from 'react';

import { useNavigate } from 'react-router-dom';
import { CFA_COMMERCE_ROUTES_VARIABLES } from '@zonofi/shared';
import { beatPlanListViewConfig } from '../../config/beat-plan-list-view';

export interface ListItemOptions {
  id: string;
  value: string;
  label: string;
}

export const useBeatPlan = () => {
  const [getBeatPlans, beatPlansResponse] = useGetBeatPlansMutation();
  const [getBeatPlanByRoute, beatPlanByRouteRes] =
    useLazyGetBeatPlanByRouteQuery();
  const [getBeatPlanByTeamMember, beatPlanByTeamMemberRes] =
    useLazyGetBeatPlanByTeamMemberQuery();
  const searchText = useAppSelector(getSearchKey);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTeamMembers, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [teamMembersList, setTeamMemberList] = useState<ListItemOptions[]>([]);
  const navigate = useNavigate();

  const [routesList, setRoutesList] = useState<ListItemOptions[]>([]);
  const [currentMonth, setCurrentMonth] = useState<Moment>(moment());
  const actionToastData = useAppSelector(getActionToastData);
  const [selectedRouteIds, setSelectedRouteIds] = useState<string[] | null>(
    null
  );
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);

  const [beatPlanViewType, setBeatPlanViewType] = useState<BeatPlanViewType>(
    BeatPlanViewType.CALENDAR_VIEW
  );
  const dateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.BEAT_PLANS)
  );
  const [isPeriodic, setIsPeriodic] = useState(true);
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const [deleteBeatPlan, deleteBeatPlanRes] = useDeleteBeatPlanMutation();

  const prevMonth = () =>
    setCurrentMonth((m) => m.clone().subtract(1, 'month'));
  const nextMonth = () => setCurrentMonth((m) => m.clone().add(1, 'month'));

  const monthStart = currentMonth.clone().startOf('month').format('YYYY-MM-DD');
  const monthEnd = currentMonth.clone().endOf('month').format('YYYY-MM-DD');

  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
    varient: '',
  });

  const [dispalySearchResult, setDisplaySearchResult] = useState(false);

  const {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    pageNo,
  } = useUserViewPreferenceUtils(ScreenNameEnums.BEAT_PLANS);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);

  const { pageSize, dateRange } = useMemo(() => {
    const { pageNo, pageSize, dateRange } = userViewPreference;
    return {
      pageNo: pageNo || 1,
      pageSize: pageSize || 10,
      dateRange: {
        startDate: dateRange?.startDate
          ? new Date(dateRange?.startDate)
          : dateSelectionRange.startDate,
        endDate: dateRange?.endDate
          ? new Date(dateRange?.endDate)
          : dateSelectionRange.endDate,
      },
    };
  }, [userViewPreference]);

  const [getAllRoutes, allRoutesResponse] = useLazyGetAllGroupsQuery();

  const getAllRoutesList = (folders: FolderItem[]): CustomerGroupListItem[] => {
    return folders?.reduce<CustomerGroupListItem[]>((acc, folder) => {
      acc.push(...folder?.customerGroups);
      if (folder?.subFolders.length) {
        acc.push(...getAllRoutesList(folder?.subFolders));
      }
      return acc;
    }, []);
  };

  useEffect(() => {
    if (teamMemberResponse?.isSuccess) {
      const teamsData = teamMemberResponse?.data?.data
        ?.filter((item) => item?.userType === 'Sales')
        ?.map((eachTeamMember) => {
          return {
            id: eachTeamMember?.id,
            value: eachTeamMember?.name,
            label: eachTeamMember?.name,
          };
        });
      setTeamMemberList(teamsData);
    }
  }, [teamMemberResponse]);

  const navigateToBeatPlanDetails = (id: string) => {
    navigate(CFA_COMMERCE_ROUTES_VARIABLES.FIELD_OPS_BEAT_PLAN_EDIT(id));
  };

  const fetchBeatPlanFilter = (searchKey?: string) => {
    getBeatPlans({
      // ...(!_.isEmpty(searchKey) ? { searchKey } : {}),
      sellerWorkspaceId: workspaceId,
      body: {
        startDate: monthStart,
        endDate: monthEnd,
        isSendListView: true,
        ...(!_.isNull(selectedRouteIds)
          ? { customerGroupRouteIds: selectedRouteIds }
          : {}),
        ...(!_.isNull(selectedFolderId) ? { folderId: selectedFolderId } : {}),
      },
    });
  };

  useEffect(() => {
    fetchTeamMembers({
      workspaceId,
      includeTeamCustomersMapping: true,
    });
    getAllRoutes({
      sellerWorkspaceId: workspaceId,
      customerGroupType: 'ROUTE',
    });
  }, []);

  useEffect(() => {
    getPreferences();
  }, []);

  useEffect(() => {
    if (!getUserViewPreferenceResponse.isFetching) {
      fetchBeatPlanFilter();
    }
  }, [getUserViewPreferenceResponse, dateRange, currentMonth]);

  useEffect(() => {
    onSelectPage(10);
  }, [isPeriodic]);

  useEffect(() => {
    if (allRoutesResponse?.data && allRoutesResponse?.isSuccess) {
      const allRoutes = getAllRoutesList(allRoutesResponse?.data?.folders);

      const routesData = allRoutes?.map((eachRoute) => {
        return {
          id: eachRoute?.id,
          value: eachRoute?.name,
          label: eachRoute?.emojiId,
        };
      });
      setRoutesList(routesData);
    }
  }, [allRoutesResponse]);

  const fetchBeatPlanByRoute = (
    routeId: string,
    startDate?: string,
    endDate?: string
  ) => {
    getBeatPlanByRoute({
      routeId: routeId,
      sellerWorkspaceId: workspaceId,
      startDate: startDate ?? monthStart,
      endDate: endDate ?? monthEnd,
    });
  };

  const fetchBeatPlanByTeamMember = (
    teamMemberId: string,
    startDate?: string,
    endDate?: string
  ) => {
    getBeatPlanByTeamMember({
      teamMemberId: teamMemberId,
      sellerWorkspaceId: workspaceId,
      startDate: startDate ?? monthStart,
      endDate: endDate ?? monthEnd,
    });
  };

  useEffect(() => {
    if (routesList?.length > 0) {
      getBeatPlanByRoute({
        routeId: routesList?.[0]?.id,
        sellerWorkspaceId: workspaceId,
        startDate: monthStart,
        endDate: monthEnd,
      });
    }
  }, [routesList]);

  useEffect(() => {
    if (beatPlansResponse?.data && beatPlansResponse?.isSuccess) {
      setTotalCount(beatPlansResponse?.data?.pagination?.totalItems);
      // setStartRecord(beatPlansResponse?.data?.pagination?. startRecord);
      // setEndRecord(beatPlansResponse?.data?.endRecord);
    }
  }, [beatPlansResponse]);

  const onSelectPage = (pageSize: number) => {
    updatePreferences({ pageSize, pageNo: 1 });
  };

  const beatPlanByRoute = {
    isLoading: beatPlanByRouteRes?.isLoading || beatPlanByRouteRes?.isFetching,
    isFailure: beatPlanByRouteRes?.isError,
    data: beatPlanByRouteRes?.data,
  };

  const beatPlanByTeamMember = {
    isLoading: beatPlanByTeamMemberRes?.isSuccess,
    isFailure: beatPlanByTeamMemberRes?.isError,
    data: beatPlanByTeamMemberRes?.data,
  };

  const beatPlansListViewData = {
    isLoading: beatPlansResponse?.isLoading,
    isFailure: beatPlansResponse?.isError,
    data: beatPlansResponse?.data?.data,
  };

  const columns = useReactTableCell(
    beatPlanListViewConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const handleKeyEnter = () => {
    if (searchText?.length > 0) {
      setDisplaySearchResult(true);

      fetchBeatPlanFilter(searchText);
    }
  };

  useEffect(() => {
    if (!searchText) setDisplaySearchResult(false);
  }, [searchText]);

  const goToCustomers = () => {
    navigateFunctions.navigateToCustomers();
  };

  const onClearSearch = () => {
    dispatch(updateSearchActive(false));
    setDisplaySearchResult(false);
    fetchBeatPlanFilter();
  };
  const getRange = ({ startDate, endDate }): string => {
    const s = new Date(startDate),
      e = new Date(endDate);
    const days = Math.floor((+e - +s) / 86_400_000) + 1;
    const fmt = (d: Date) =>
      [d.getDate(), d.getMonth() + 1, d.getFullYear()]
        .map((n) => String(n).padStart(2, '0'))
        .join('/');
    return `(${fmt(s)} - ${fmt(e)}) - ${days} Days`;
  };

  const onDeleteBeatPlan = (id: string) => {
    deleteBeatPlan({
      id: id,
      sellerWorkspaceId: workspaceId,
    });
  };

  useEffect(() => {
    if (deleteBeatPlanRes?.isSuccess) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Beat plan deleted successfully`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
      fetchBeatPlanFilter();
    } else if (deleteBeatPlanRes?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to delete Beat plan`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [deleteBeatPlanRes]);

  useEffect(() => {
    fetchBeatPlanFilter();
  }, [selectedRouteIds, selectedFolderId]);

  const additionalColumns = Object.keys(beatPlanListViewConfig)
    .filter((key) => beatPlanListViewConfig[key].isAdditional)
    .map((filteredKey) => ({
      ...beatPlanListViewConfig[filteredKey],
      key: filteredKey,
    }));

  return {
    teamMembersList,
    routesList,
    beatPlanByRoute,
    beatPlanByTeamMember,
    pageSize,
    onSelectPage,
    pageNo,
    getUserViewPreferenceResponse,
    beatPlanViewType,
    setBeatPlanViewType,
    beatPlansListViewData,
    totalCount,
    fetchBeatPlanByRoute,
    fetchBeatPlanByTeamMember,
    updatePreferences,
    startRecord,
    endRecord,
    columns,
    dateRange,
    handleKeyEnter,
    onClearSearch,
    isPeriodic,
    setIsPeriodic,
    currentMonth,
    prevMonth,
    nextMonth,
    goToCustomers,
    isSearchEntered: searchText?.length > 0,
    teamMemberData: teamMemberResponse?.data?.data,
    routesData: allRoutesResponse?.data?.folders,
    getRange,
    navigateToBeatPlanDetails,
    actionToastData,
    warningModal,
    setWarningModal,
    onDeleteBeatPlan,
    navigate,
    searchText,
    dispalySearchResult,
    selectedRouteIds,
    setSelectedRouteIds,
    selectedFolderId,
    setSelectedFolderId,
    additionalColumns,
  };
};
