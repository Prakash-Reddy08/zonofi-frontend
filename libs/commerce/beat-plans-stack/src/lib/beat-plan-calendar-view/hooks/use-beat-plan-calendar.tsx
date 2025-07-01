// hooks/use-beat-plan-calendar.ts
import { useState, useMemo, useEffect } from 'react';
import moment, { Moment } from 'moment';
import type {
  GetBeatPlanByRouteResponse,
  GetBeatPlanByTeamMemberResponse,
} from '@zonofi/seller-rtk-store';
import type { option } from '@zonofi/zo-components';
import type { ListItemOptions } from '../beat-plan-calendar-view';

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

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [hoveredEvents, setHoveredEvents] = useState<SimpleEvent[]>([]);
  const [hoveredDate, setHoveredDate] = useState<string>('');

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
    if (sortBy === BeatPlanTypeEnum.Routes) {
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
    } else {
      eventsByMember?.forEach((entry) =>
        entry?.customers?.length > 0
          ? entry?.customers?.forEach((c) => {
              const date = entry.date;
              map[date] = map[date] || [];
              map[date].push({
                id: c?.id,
                date,
                title: c?.name,
                resource: {
                  member: entry.teamMember,
                  isCutomersIncludes: entry?.customers?.length > 0,
                  customer: c,
                },
              });
            })
          : entry?.routes.forEach((r) => {
              const date = entry.date;
              map[date] = map[date] || [];
              map[date].push({
                id: r?.id,
                date,
                title: r?.name,
                resource: {
                  member: entry?.teamMember,
                  route: r,
                  isCutomersIncludes: entry?.customers?.length > 0,
                },
              });
            })
      );
    }
    return map;
  }, [sortBy, eventsByRoute, eventsByMember]);

  // Dropdown options
  const typeOptions: option[] = [
    { label: 'Routes', value: BeatPlanTypeEnum.Routes },
    { label: 'Team Members', value: BeatPlanTypeEnum.TeamMembers },
  ];
  const secondaryOptions = (
    sortBy === BeatPlanTypeEnum.Routes ? routesList : teamMembersList
  )?.map((o) => ({
    label: o?.value,
    value: o?.value,
  }));

  const onSelectSecondary = (id: string, val: string) => {
    setSelectedData({
      id: id,
      value: val,
      label: val,
    });
    sortBy === BeatPlanTypeEnum.Routes
      ? onFetchByRoute(id)
      : onFetchByMember(id);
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
    typeOptions,
    secondaryOptions,
    onSelectSecondary,
    anchorEl,
    setAnchorEl,
    hoveredEvents,
    setHoveredEvents,
    hoveredDate,
    setHoveredDate,
  };
}
