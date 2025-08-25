// hooks/use-beat-plan-calendar.ts
import { useState, useMemo, useEffect } from 'react';
import moment, { Moment } from 'moment';
import {
  BeatPlanCalenderItem,
  BeatPlanCalenderTeamMember,
  ClockInRecord,
  VisitResponse,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useCustomerLocationUpdateMutation,
  useGetBeatPlanDayViewMutation,
  useLazyClockInHistoryQuery,
  useLazyGetWebVisitsQuery,
} from '@zonofi/seller-rtk-store';
import type { option } from '@zonofi/zo-components';
import type { ListItemOptions } from '../beat-plan-calendar-view';
import { SHARED_SVGS } from '@zonofi/shared';
import { VisitLocationStatus } from '@zonofi/common';
import { useGoogleAddress } from './useGoogleAddress';
import _ from 'lodash';

export interface SimpleEvent {
  id: string;
  date: string;
  title: string;
}

export enum BeatPlanTypeEnum {
  Routes = 'Routes',
  TeamMembers = 'TeamMembers',
}

interface UseHookProps {
  eventsByRoute: {
    date: string;
    teamMemberData: {
      teamMemberName: string;
      teamMemberPhone: string;
    }[];
  }[];
  routesList: ListItemOptions[];
  onFetchByRoute: (
    routeIds: string[] | null,
    folderIds: string | null,
    startDate?: string,
    endDate?: string,
  ) => void;
}

export interface SelectedResource {
  route: {
    id: string;
    name: string;
    customerGroupType: string;
    emojiId: string;
  }[];
  member: BeatPlanCalenderTeamMember;
}

export function useBeatPlanCalendar({
  eventsByRoute,
  routesList,
  onFetchByRoute,
}: UseHookProps) {
  const [currentMonth, setCurrentMonth] = useState<Moment>(moment());
  const [sortBy, setSortBy] = useState<BeatPlanTypeEnum>(
    BeatPlanTypeEnum.Routes,
  );
  const [getUserColckIn, userColckInRes] = useLazyClockInHistoryQuery();
  const [modifyLocation, setModifyLocation] = useState('');

  const [selectedId, setSelectedId] = useState('');

  const [getUserActivityReq, useActivityRes] = useLazyGetWebVisitsQuery();
  const [userClockInData, setUserColckinData] = useState<ClockInRecord[]>([]);
  const workSpace = useAppSelector(getWorkspace);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [hoveredEvents, setHoveredEvents] = useState<SimpleEvent[]>([]);
  const [hoveredDate, setHoveredDate] = useState<string>('');

  const [selectedRouteIds, setSelectedRouteIds] = useState<string[] | null>(
    null,
  );
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [isOpenActivities, setIsOpenActivities] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState('');
  const [selectedMember, setSelectedMember] = useState('');
  const [getBeatPlanByDay, getBeatPlanByDayResponse] =
    useGetBeatPlanDayViewMutation();

  const [selectedDateResource, setSelectedDateResource] =
    useState<SelectedResource[]>();

  const { getLocation } = useGoogleAddress();

  const [userVisitActivity, setUserVisitActivity] = useState<{
    [date: string]: VisitResponse[];
  }>({});
  const [updateLatLng] = useCustomerLocationUpdateMutation();
  const [updateCustomer, setUpdateCustomer] = useState('');
  const [updateCustomerLatLng, setUpdateCustomerLatLng] = useState<{
    lat: number;
    lng: number;
  }>({
    lat: null,
    lng: null,
  });

  const [updatedLatLng, setUpdatedLatLng] = useState<{
    id: string;
    name: string;
    latLng: { lat: number; lng: number };
  }>({
    name: '',
    id: '',
    latLng: { lat: null, lng: null },
  });

  const [location, setLocation] = useState<string | null>(null);

  const [latLngData, setLatLngData] = useState<
    {
      id: string;
      pinIcon: string;
      name: string;
      date: string;
      time: string;
      address?: string;
      latAndLng: { lat: number; lng: number };
    }[]
  >([]);

  // Calculate month start/end in YYYY-MM-DD
  const monthStart = currentMonth.clone().startOf('month').format('YYYY-MM-DD');
  const monthEnd = currentMonth.clone().endOf('month').format('YYYY-MM-DD');

  // Navigate months
  const prevMonth = () =>
    setCurrentMonth((m) => m.clone().subtract(1, 'month'));
  const nextMonth = () => setCurrentMonth((m) => m.clone().add(1, 'month'));

  //selected date
  const selectedDate = hoveredEvents?.[0]?.date;

  // Calendar grid data
  const daysOfWeek = moment.weekdays();
  const startDay = currentMonth.clone().startOf('month').weekday();
  const totalDays = currentMonth.daysInMonth();
  const blanks = Array(startDay).fill(null as number | null);
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);
  const calendarCells = [...blanks, ...days];

  // Events grouped by date
  const groupedEvents = useMemo(() => {
    const map: Record<string, SimpleEvent[]> = {};

    eventsByRoute?.forEach((d) =>
      d?.teamMemberData?.forEach((m) => {
        const date = d?.date;
        map[date] = map[date] || [];
        map[date].push({
          id: m.teamMemberName,
          date,
          title: m.teamMemberName,
        });
      }),
    );
    return map;
  }, [eventsByRoute]);

  const routeOptions = routesList?.map((o) => ({
    label: o?.value,
    value: o?.value,
  }));

  useEffect(() => {
    if (userColckInRes.isSuccess) {
      setUserColckinData(userColckInRes?.data?.records);
    }
  }, [userColckInRes]);

  useEffect(() => {
    if (currentMonth || selectedFolderId || selectedRouteIds) {
      setIsOpenActivities(false);
      onFetchByRoute(selectedRouteIds, selectedFolderId, monthStart, monthEnd);
    }
  }, [currentMonth, selectedFolderId, selectedRouteIds]);

  useEffect(() => {
    if (hoveredEvents) {
      getBeatPlanByDay({
        sellerWorkspaceId: workSpace.id,
        startDate: monthStart,
        endDate: monthEnd,
        isSendListView: false,
        ...(selectedRouteIds
          ? { customerGroupRouteIds: selectedRouteIds }
          : {}),
        ...(selectedFolderId ? { folderId: selectedFolderId } : {}),
        date: moment(hoveredEvents?.[0]?.date)
          ?.format('YYYY-MM-DD')
          ?.toString(),
      });
    }
  }, [hoveredEvents]);

  useEffect(() => {
    // getUserColckIn({
    //   sellerWorkspaceId: workSpace.id,
    //   teamMemberId: '',
    // startDate: moment(hoveredEvents?.[0]?.date)
    //   ?.format('YYYY-MM-DD')
    //   ?.toString(),
    //   endDate: moment(hoveredEvents?.[0]?.date)
    //     ?.format('YYYY-MM-DD')
    //     .toString(),
    // });
    if (selectedDateResource) {
      setSelectedMember(
        selectedDateResource?.[0]?.member?.teamMemberName ?? '',
      );
      setSelectedRoute(
        `Routes: ${selectedDateResource?.[0]?.route
          ?.slice(0, 3)
          ?.map((x) => x?.name)
          ?.join(',')} ${
          selectedDateResource?.[0]?.route?.length > 3
            ? `+ ${selectedDateResource?.[0]?.route?.length - 3}`
            : ''
        }`,
      );
      getUserActivity(selectedDateResource?.[0]?.member?.teamMemberId);
    }
  }, [selectedDateResource]);

  useEffect(() => {
    if (
      getBeatPlanByDayResponse?.isSuccess &&
      getBeatPlanByDayResponse?.data?.data
    ) {
      const data =
        getBeatPlanByDayResponse?.data?.data?.[0]?.teamMemberData?.map((x) => ({
          route: x?.Routes,
          member: x,
        }));
      setSelectedDateResource(data);
    }
  }, [getBeatPlanByDayResponse]);

  const getLocationStatus = (locationStatus: any) => {
    switch (locationStatus) {
      case VisitLocationStatus.UNAVAILABLE:
        return SHARED_SVGS.ZotokPinPurple;
      case VisitLocationStatus.INCORRECT:
        return SHARED_SVGS.ZotokPinRed;
      default:
        return SHARED_SVGS.ZotokPinGreen;
    }
  };

  useEffect(() => {
    if (!useActivityRes.isFetching && useActivityRes.isSuccess) {
      const data = useActivityRes?.data
        ?.map((x) => x?.visits)
        .flat()
        ?.reduce((acc, data) => {
          const date = moment(data?.visitedDateTime).format('YYYY-MM-DD');
          if (acc[date]) {
            acc[date].push(data);
          } else {
            acc[date] = [data];
          }
          return acc;
        }, {});
      setUserVisitActivity(data);

      const latlong = useActivityRes?.data
        ?.map((x) => x?.visits)
        .flat()
        ?.map((visit) => ({
          id: visit.id,
          pinIcon: getLocationStatus(visit.locationStatus),
          name: visit?.customerDetails?.name ?? '',
          date: moment(visit.visitedDateTime).format('DD MMM YYYY'),
          time: moment(visit.visitedDateTime).format('h:mm A'),
          latAndLng: { lat: Number(visit.lat), lng: Number(visit.lng) },
        }));
      setLatLngData(latlong);
    }
  }, [useActivityRes]);

  const getUserActivity = (teamMemberId?: string) => {
    const data = selectedDateResource?.find(
      (x) => x?.member?.teamMemberId === teamMemberId,
    );
    const route = `Routes: ${data?.route
      ?.slice(0, 3)
      ?.map((x) => x?.name)
      ?.join(',')} ${
      data && data?.route?.length > 3 ? `+ ${data?.route?.length - 3}` : ''
    }`;

    setSelectedRoute(route);

    getUserActivityReq({
      sellerWorkspaceId: workSpace.id,
      isSeller: workSpace.isSeller ?? true,
      ...(teamMemberId ? { teamMemberId } : {}),
      startDate: moment(hoveredEvents?.[0]?.date)
        ?.format('YYYY-MM-DD')
        ?.toString(),
      endDate: moment(hoveredEvents?.[0]?.date)
        ?.format('YYYY-MM-DD')
        .toString(),
    });
  };

  const getVisitData = (userDate: string) => {
    return userVisitActivity[userDate];
  };

  const updateLoaction = (visitId: string) => {
    if (!_.isEmpty(updateCustomer)) {
      updateLatLng({
        visitId: visitId,
        sellerWorkspaceId: workSpace.id,
        body: {
          lat: updateCustomerLatLng.lat,
          lng: updateCustomerLatLng.lng,
          physicalAddress: location ?? '',
        },
      });
      setModifyLocation('');
      getUserActivity();
    }

    if (
      updatedLatLng.latLng.lat !== null &&
      updatedLatLng.latLng.lng !== null
    ) {
      updateLatLng({
        visitId: visitId,
        sellerWorkspaceId: workSpace.id,
        body: {
          lat: updatedLatLng.latLng.lat,
          lng: updatedLatLng.latLng.lng,
          physicalAddress: updatedLatLng.name,
        },
      });
      setModifyLocation('');
      getUserActivity();
    }
  };

  // useEffect(() => {
  //   const data = useActivityRes?.data
  //     ?.map((x) => x?.visits)
  //     .flat()
  //     ?.filter((visit) => visit.id === updateCustomer)
  //     .map((item) => ({ lat: Number(item?.lat), lng: Number(item?.lng) }))[0];
  //   data && setUpdateCustomerLatLng(data);
  //   const fetchLocation = async () => {
  //     if (data?.lat && data?.lng) {
  //       const loc = await getLocation(Number(data?.lat), Number(data?.lng));
  //       setLocation(loc);
  //     }
  //   };

  //   fetchLocation();
  // }, [updateCustomer]);

  const selectedTeamMembers =
    selectedDateResource?.map((x) => ({
      value: x?.member?.teamMemberId,
      label: x?.member?.teamMemberName,
    })) ?? [];

  return {
    currentMonth,
    daysOfWeek,
    calendarCells,
    groupedEvents,
    prevMonth,
    nextMonth,
    sortBy,
    setSortBy,
    routeOptions,
    anchorEl,
    setAnchorEl,
    hoveredEvents,
    setHoveredEvents,
    hoveredDate,
    setHoveredDate,
    getVisitData,
    VisitsRes: useActivityRes?.data ?? [],
    modifyLocation,
    setModifyLocation,
    userClockInData,
    selectedId,
    setSelectedId,
    selectedDate,
    updatedLatLng,
    setUpdatedLatLng,
    updateCustomer,
    setUpdateCustomer,
    updateLoaction,
    selectedRouteIds,
    setSelectedRouteIds,
    selectedFolderId,
    setSelectedFolderId,
    isOpenActivities,
    setIsOpenActivities,
    getUserActivity,
    selectedTeamMembers,
    selectedRoute,
    selectedMember,
    setSelectedMember,
    selectedDateResource,
  };
}
