import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllGroupsQuery,
  useLazyGetBeatPlanByFilterQuery,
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
} from '@zonofi/seller-rtk-store';
import { useUserViewPreferenceUtils } from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';

export interface ListItemOptions {
  id: string;
  value: string;
  label: string;
}

export const useBeatPlan = () => {
  const [getBeatPlanByFilter, beatPlanByFilterRes] =
    useLazyGetBeatPlanByFilterQuery();
  const [getBeatPlanByRoute, beatPlanByRouteRes] =
    useLazyGetBeatPlanByRouteQuery();
  const [getBeatPlanByTeamMember, beatPlanByTeamMemberRes] =
    useLazyGetBeatPlanByTeamMemberQuery();

  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTeamMembers, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [teamMembersList, setTeamMemberList] = useState<ListItemOptions[]>([]);

  const [routesList, setRoutesList] = useState<ListItemOptions[]>([]);

  const [beatPlanViewType, setBeatPlanViewType] = useState<BeatPlanViewType>(
    BeatPlanViewType.CALENDAR_VIEW
  );
  const dateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.BEAT_PLANS)
  );

  const currentMonth = moment();

  const monthStart = currentMonth.clone().startOf('month').format('YYYY-MM-DD');
  const monthEnd = currentMonth.clone().endOf('month').format('YYYY-MM-DD');

  const {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
  } = useUserViewPreferenceUtils(ScreenNameEnums.BEAT_PLANS);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);

  const { pageNo, pageSize, dateRange } = useMemo(() => {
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

  const searchKey = useAppSelector(getSearchKey);

  const [getAllRoutes, allRoutesResponse] = useLazyGetAllGroupsQuery();

  const getAllRoutesList = (folders: FolderItem[]): CustomerGroupListItem[] => {
    return folders.reduce<CustomerGroupListItem[]>((acc, folder) => {
      acc.push(...folder?.customerGroups);
      if (folder?.subFolders.length) {
        acc.push(...getAllRoutesList(folder.subFolders));
      }
      return acc;
    }, []);
  };

  useEffect(() => {
    if (teamMemberResponse?.isSuccess) {
      const teamsData = teamMemberResponse?.data?.map((eachTeamMember) => {
        return {
          id: eachTeamMember?.id,
          value: eachTeamMember?.name,
          label: eachTeamMember?.name,
        };
      });
      setTeamMemberList(teamsData);
    }
  }, [teamMemberResponse]);

  const fetchBeatPlanFilter = (searchKey?: string) => {
    getBeatPlanByFilter({
      ...(!_.isEmpty(searchKey) ? { searchKey } : {}),
      sellerWorkspaceId: workspaceId,
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD'),
      pageNo: pageNo,
      pageSize: pageSize,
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
  }, [getUserViewPreferenceResponse, dateRange, pageNo, pageSize]);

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
    if (beatPlanByFilterRes?.data && beatPlanByFilterRes?.isSuccess) {
      setTotalCount(beatPlanByFilterRes?.data?.totalCount);
      setStartRecord(beatPlanByFilterRes?.data?.startRecord);
      setEndRecord(beatPlanByFilterRes?.data?.endRecord);
    }
  }, [beatPlanByFilterRes]);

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
    isLoading:
      beatPlanByFilterRes?.isLoading || beatPlanByFilterRes?.isFetching,
    isFailure: beatPlanByFilterRes?.isError,
    data: beatPlanByFilterRes?.data?.beatPlans,
  };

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
    startRecord,
    endRecord,
    teamMemberData: teamMemberResponse?.data,
    routesData: getAllRoutesList(allRoutesResponse?.data?.folders ?? []),
  };
};
