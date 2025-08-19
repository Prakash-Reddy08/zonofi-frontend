import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllGroupsQuery,
  useLazyGetChannelMembersSentInviteQuery,
  CustomerGroupListItem,
  FolderItem,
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
  useGetCalenderBeatPlansMutation,
  ColumnConfig,
  getAppliedFiltersByScreen,
  SiftScreenEnum,
  useGetBeatPlansFiltersMutation,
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
    useGetCalenderBeatPlansMutation();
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
    null,
  );
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);

  const [beatPlanViewType, setBeatPlanViewType] = useState<BeatPlanViewType>(
    BeatPlanViewType.CALENDAR_VIEW,
  );
  const dateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.BEAT_PLANS),
  );
  const [isPeriodic, setIsPeriodic] = useState(true);
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const [deleteBeatPlan, deleteBeatPlanRes] = useDeleteBeatPlanMutation();

  const prevMonth = () =>
    setCurrentMonth((m) => m.clone().subtract(1, 'month'));
  const nextMonth = () => setCurrentMonth((m) => m.clone().add(1, 'month'));
  const [fetchBeatPlansFilters, beatPlansFiltersResponse] =
    useGetBeatPlansFiltersMutation();

  const monthStart = currentMonth.clone().startOf('month').format('YYYY-MM-DD');
  const monthEnd = currentMonth.clone().endOf('month').format('YYYY-MM-DD');
  const [beatPlanListConfig, setBeatPlanListConfig] = useState<
    Record<any, ColumnConfig>
  >(beatPlanListViewConfig);

  const [isBeatPlanHover, setIsBeatPlanHover] = useState({
    open: false,
    id: '',
  });

  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.BEAT_PLANS_SCREEN),
  );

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
    const customerGroups = appliedSiftFilters?.customerGroups;
    const customers = appliedSiftFilters?.customers;
    const teamMembers = appliedSiftFilters?.teamMembers;
    getBeatPlans({
      // ...(!_.isEmpty(searchKey) ? { searchKey } : {}),
      sellerWorkspaceId: workspaceId,
      body: {
        startDate: monthStart,
        endDate: monthEnd,
        ...(!_.isEmpty(searchKey) ? { pageNo: 1 } : { pageNo: pageNo }),
        pageSize: pageSize,
        ...(customerGroups ? { customerGroupSegmentIds: customerGroups } : {}),
        ...(customers ? { customerIds: customers } : {}),
        ...(teamMembers ? { teamMemberIds: teamMembers } : {}),
        isSendListView: true,
        ...(!_.isNull(selectedRouteIds)
          ? { customerGroupRouteIds: selectedRouteIds }
          : {}),
        ...(!_.isNull(selectedFolderId) ? { folderId: selectedFolderId } : {}),
      },
    });
  };

  const getBeatPlansFilters = () => {
    fetchBeatPlansFilters({
      sellerWorkspaceId: workspaceId,
      startDate: monthStart,
      endDate: monthEnd,
    });
  };

  useEffect(() => {
    getAllRoutes({
      sellerWorkspaceId: workspaceId,
      customerGroupType: 'ROUTE',
    });
  }, []);

  useEffect(() => {
    getPreferences();
  }, []);

  useEffect(() => {
    if (beatPlanViewType !== BeatPlanViewType.CALENDAR_VIEW) {
      fetchBeatPlanFilter();
    }
  }, [
    dateRange,
    currentMonth,
    selectedRouteIds,
    selectedFolderId,
    pageNo,
    pageSize,
    beatPlanViewType,
    appliedSiftFilters,
  ]);

  useEffect(() => {
    getBeatPlansFilters();
  }, [dateRange, currentMonth]);

  useEffect(() => {
    onSelectPage(10);
  }, [selectedRouteIds, selectedFolderId, currentMonth]);

  useEffect(() => {
    if (allRoutesResponse?.data && allRoutesResponse?.isSuccess) {
      const allRoutes = getAllRoutesList(allRoutesResponse?.data?.folders);

      const routesData = allRoutes?.map((eachRoute) => {
        return {
          id: eachRoute?.id,
          value: eachRoute?.customerCount?.toString(),
          label: eachRoute?.name,
        };
      });
      setRoutesList(routesData);
    }
  }, [allRoutesResponse]);

  const fetchBeatPlanByRoute = (
    routeIds: string[] | null,
    folderIds: string | null,
    startDate?: string,
    endDate?: string,
  ) => {
    getBeatPlanByRoute({
      sellerWorkspaceId: workspaceId,
      body: {
        startDate: startDate,
        endDate: endDate,
        isSendListView: false,
        ...(!_.isNull(routeIds) ? { customerGroupRouteIds: routeIds } : {}),
        ...(!_.isNull(folderIds) ? { folderId: folderIds } : {}),
      },
    });
  };

  useEffect(() => {
    if (beatPlansResponse?.data && beatPlansResponse?.isSuccess) {
      setTotalCount(beatPlansResponse?.data?.pagination?.totalItems);
      setStartRecord(beatPlansResponse?.data?.pagination?.startRecord);
      setEndRecord(beatPlansResponse?.data?.pagination?.endRecord);
    }
  }, [beatPlansResponse]);

  const onSelectPage = (pageSize: number) => {
    updatePreferences({ pageSize, pageNo: 1 });
  };

  const beatPlanByRoute = {
    isLoading: beatPlanByRouteRes?.isLoading,
    isFailure: beatPlanByRouteRes?.isError,
    data: beatPlanByRouteRes?.data?.data,
  };

  const beatPlansListViewData = {
    isLoading: beatPlansResponse?.isLoading,
    isFailure: beatPlansResponse?.isError,
    data: beatPlansResponse?.data?.data,
  };

  const columns = useReactTableCell(
    beatPlanListConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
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
        }),
      );
      fetchBeatPlanFilter();
    } else if (deleteBeatPlanRes?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to delete Beat plan`,
          description: '',
          type: MultiToastType.ERROR,
        }),
      );
    }
  }, [deleteBeatPlanRes]);

  const additionalColumns = Object.keys(beatPlanListConfig)
    .filter((key) => beatPlanListConfig[key].isAdditional)
    .map((filteredKey) => ({
      ...beatPlanListConfig[filteredKey],
      key: filteredKey,
    }));

  return {
    teamMembersList,
    routesList,
    beatPlanByRoute,
    pageSize,
    onSelectPage,
    pageNo,
    getUserViewPreferenceResponse,
    beatPlanViewType,
    setBeatPlanViewType,
    beatPlansListViewData,
    totalCount,
    fetchBeatPlanByRoute,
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
    beatPlanListConfig,
    setBeatPlanListConfig,
    isBeatPlanHover,
    setIsBeatPlanHover,
  };
};
