import {
  BeatPlanRoute,
  BeatPlanTeamMember,
  BeatPlanType,
  BeatPlanTypeEnum,
  GetBeatPlanByRouteResponse,
  GetBeatPlanByTeamMemberResponse,
} from '@zonofi/seller-rtk-store';
import { option } from '@zonofi/zo-components';
import { useMemo, useState } from 'react';
import { ListItemOptions } from '../beat-plan-calendar-view';

interface BeatPlanCalenderHookProps {
  beatPlanByRoutesData: GetBeatPlanByRouteResponse;
  beatPlanByTeamMembersData: GetBeatPlanByTeamMemberResponse;
  teamMembersList: ListItemOptions[];
  routesList: ListItemOptions[];
}

export interface SimpleEvent {
  title: string;
  start: Date;
  end: Date;
  resource: any;
}

export const useBeatPlanCalendar = (props: BeatPlanCalenderHookProps) => {
  const {
    beatPlanByRoutesData,
    beatPlanByTeamMembersData,
    teamMembersList,
    routesList,
  } = props;

  const [sortBy, setSortBy] = useState<BeatPlanTypeEnum>(
    BeatPlanTypeEnum.Routes
  );
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [hoverInfo, setHoverInfo] = useState<{
    event: SimpleEvent;
    anchor: HTMLElement;
  } | null>(null);

  const events: SimpleEvent[] = useMemo(() => {
    if (sortBy === BeatPlanTypeEnum.Routes && selectedRouteId) {
      return selectedRouteDates();
    }
    if (sortBy === BeatPlanTypeEnum.TeamMembers && selectedMemberId) {
      return selectedMemberDates();
    }
    return [];
  }, [sortBy, selectedRouteId, selectedMemberId]);

  const selectedRouteDates = (): SimpleEvent[] => {
    const routeDates = beatPlanByRoutesData.dates;
    return routeDates
      .filter((d) => d.teamMembers && d.teamMembers.length)
      .flatMap((d) =>
        d.teamMembers.map((member) => ({
          title: member.employeeName,
          start: new Date(d.scheduleDate),
          end: new Date(d.scheduleDate),
          resource: { dateSchedule: d, member },
        }))
      );
  };

  const selectedMemberDates = (): SimpleEvent[] =>
    beatPlanByTeamMembersData
      .filter((entry) => entry.teamMember.id === selectedMemberId)
      .map((entry) => ({
        title: entry.date,
        start: new Date(entry.date),
        end: new Date(entry.date),
        resource: { entry },
      }));

  const handleEventMouseOver = (event: SimpleEvent, e: React.MouseEvent) => {
    //@ts-ignore
    setHoverInfo({ event, anchor: e.currentTarget });
  };

  const handleHide = () => setHoverInfo(null);

  const typeOptions: option[] = Object.values(BeatPlanTypeEnum).map((v) => ({
    label: v,
    value: v,
  }));

  const options =
    sortBy === BeatPlanTypeEnum.Routes ? routesList : teamMembersList;

  const displayOptions: option[] = options.map((o) => ({
    label: o.label,
    value: o.value,
  }));

  const handleSecondChange = (val: string) => {
    if (sortBy === BeatPlanTypeEnum.Routes) {
      setSelectedRouteId(val);
    } else {
      setSelectedMemberId(val);
    }
  };

  const selectedTeamberValue = teamMembersList?.find(
    (x) => x?.id == selectedMemberId
  )?.value;
  const selectedRouteValue = routesList?.find(
    (x) => x?.id === selectedRouteId
  )?.value;

  return {
    handleHide,
    handleEventMouseOver,
    hoverInfo,
    setSortBy,
    sortBy,
    events,
    displayOptions,
    typeOptions,
    handleSecondChange,
    selectedTeamberValue,
    selectedRouteValue,
  };
};
