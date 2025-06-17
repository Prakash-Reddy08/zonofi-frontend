import React from 'react';
import './beat-plan-screen.scss';
import { useBeatPlan } from './hooks/use-beat-plan-screen';
import { BeatPlanCalendarView } from '@zonofi/beat-plans-stack';

export const BeatPlanScreen: React.FC = () => {
  const {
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
  } = useBeatPlan();

  return (
    <BeatPlanCalendarView
      beatPlanByRoutesData={beatPlanByRoute?.data}
      beatPlanByTeamMembersData={beatPlanByTeamMember?.data}
      teamMembersList={teamMembersList}
      routesList={routesList}
      fetchBeatPlanByRoute={fetchBeatPlanByRoute}
      fetchBeatPlanByTeamMember={fetchBeatPlanByTeamMember}
    />
  );
};
