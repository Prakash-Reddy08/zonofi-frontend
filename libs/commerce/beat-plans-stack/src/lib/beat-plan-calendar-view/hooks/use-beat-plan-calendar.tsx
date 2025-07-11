// hooks/use-beat-plan-calendar.ts
import { useState, useMemo, useEffect } from 'react';
import moment, { Moment } from 'moment';
import {
  VisitResponse,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useLazyGetWebVisitsQuery,
  type GetBeatPlanByRouteResponse,
  type GetBeatPlanByTeamMemberResponse,
} from '@zonofi/seller-rtk-store';
import type { option } from '@zonofi/zo-components';
import type { ListItemOptions } from '../beat-plan-calendar-view';
import { SHARED_SVGS } from '@zonofi/shared';
import { VisitLocationStatus } from '@zonofi/common';

export interface SimpleEvent {
  id: string;
  date: string;
  title: string;
  resource: any;
}

export enum BeatPlanTypeEnum {
  Routes = 'Routes',
  TeamMembers = 'TeamMembers',
}

interface UseHookProps {
  eventsByRoute: GetBeatPlanByRouteResponse;
  eventsByMember: GetBeatPlanByTeamMemberResponse;
  teamMembersList: ListItemOptions[];
  routesList: ListItemOptions[];
  onFetchByRoute: (
    routeId: string,
    startDate?: string,
    endDate?: string
  ) => void;
  onFetchByMember: (
    teamMemberId: string,
    startDate?: string,
    endDate?: string
  ) => void;
}

export function useBeatPlanCalendar({
  eventsByRoute,
  eventsByMember,
  teamMembersList,
  routesList,
  onFetchByRoute,
  onFetchByMember,
}: UseHookProps) {
  const [currentMonth, setCurrentMonth] = useState<Moment>(moment());
  const [sortBy, setSortBy] = useState<BeatPlanTypeEnum>(
    BeatPlanTypeEnum.Routes
  );
  const [selectedData, setSelectedData] = useState<ListItemOptions>({
    id: '',
    value: '',
    label: '',
  });

  const [getUserActivityReq, useActivityRes] = useLazyGetWebVisitsQuery();
  const workSpace = useAppSelector(getWorkspace);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [hoveredEvents, setHoveredEvents] = useState<SimpleEvent[]>([]);
  const [hoveredDate, setHoveredDate] = useState<string>('');

  const [userVisitActivity, setUserVisitActivity] = useState<{
    [date: string]: VisitResponse[];
  }>({});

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
    eventsByRoute?.dates?.forEach((d) =>
      d?.teamMembers?.forEach((m) => {
        const date = d?.scheduleDate;
        map[date] = map[date] || [];
        map[date].push({
          id: m.id,
          date,
          title: m.employeeName,
          resource: { route: eventsByRoute.route, member: m },
        });
      })
    );
    return map;
  }, [sortBy, eventsByRoute, eventsByMember]);

  // Dropdown options

  const routeOptions = routesList?.map((o) => ({
    label: o?.value,
    value: o?.value,
  }));

  const onSelectRoute = (id: string, val: string) => {
    setSelectedData({
      id: id,
      value: val,
      label: val,
    });
    onFetchByRoute(id);
  };

  useEffect(() => {
    if (currentMonth && selectedData?.id) {
      if (sortBy === BeatPlanTypeEnum.Routes) {
        onFetchByRoute(selectedData?.id, monthStart, monthEnd);
      } else {
        onFetchByMember(selectedData?.id, monthStart, monthEnd);
      }
    }
  }, [currentMonth, sortBy, selectedData?.id]);

  useEffect(() => {
    if (routesList) {
      setSelectedData(routesList?.[0]);
    }
  }, [routesList]);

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

  const getUserActivity = () => {
    getUserActivityReq({
      sellerWorkspaceId: workSpace.id,
      isSeller: workSpace.isSeller ?? true,
      startDate: moment(hoveredEvents?.[0]?.date)
        ?.format('YYYY-MM-DD')
        ?.toString(),
      endDate: moment(hoveredEvents?.[0]?.date)
        ?.format('YYYY-MM-DD')
        .toString(),

      // teamMemberId: params?.get('id'),
    });
  };

  useEffect(() => {
    getUserActivity();
  }, [hoveredEvents]);

  return {
    currentMonth,
    daysOfWeek,
    calendarCells,
    groupedEvents,
    prevMonth,
    nextMonth,
    sortBy,
    setSortBy,
    selectedData,
    setSelectedData,
    routeOptions,
    onSelectRoute,
    anchorEl,
    setAnchorEl,
    hoveredEvents,
    setHoveredEvents,
    hoveredDate,
    setHoveredDate,
  };
}
