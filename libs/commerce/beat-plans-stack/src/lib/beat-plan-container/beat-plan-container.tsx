import React, { useState, useCallback } from 'react';
import { BeatPlanCreateHeader } from '../beat-plan-create-header/beat-plan-create-header';
import './beat-plan-container.scss';

import { BeatPlanning } from '../beat-planning/beat-planning';
import { BeatRouteDetails } from '../beat-route-details/beat-route-details';
import { useBeatPlanRouteContainerHook } from './hooks/use-beat-plan-container-hook';

export const BeatPlanContainer: React.FC = () => {
  const {
    teamMembersList,
    frequencyList,
    customStaticRanges,
    selectedDate,
    setSelectedDate,
    isDropdownOpen,
    setIsDropdownOpen,
    AddDeleteRow,
    beatChangesList,
    onChange,
    activePerodic,
    setActivePerodic,
    beatPlanningState,
    isMiscellaneousAllowed,
    beatPlanList,
    selectedDateRange,
    beatMiscellaneousChangesList,
    folders,
    onCreateBeatPlan,
    onBeatChange,
    onAddmiscellaneousItem,
    AddDeleteRowMiscellaneous,
    isUpdate,
    beatPlanType,
    onUpdateBeatPlan,
    getValidDatesList,
    AddDeleteNonPeriodicRow,
    beatNonPeroidicChangesList,
    getTeamMembers,
    teamMemberIdQueryParams,
  } = useBeatPlanRouteContainerHook();

  return (
    <div className="beat-plan-container">
      {/* <BeatPlanCreateHeader
        onCreateBeatPlan={onCreateBeatPlan}
        isUpdate={isUpdate}
        onUpdateBeatPlan={onUpdateBeatPlan}
      /> */}
      <BeatPlanning
        teamMembersList={teamMembersList}
        getTeamMembers={getTeamMembers}
        frequencyList={frequencyList}
        customStaticRanges={customStaticRanges}
        beatPlanningState={beatPlanningState}
        onChange={onChange}
        beatPlanType={beatPlanType}
        setActivePerodic={setActivePerodic}
        activePerodic={activePerodic}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        isDropdownOpen={isDropdownOpen}
        selectedDateRange={selectedDateRange}
        setIsDropdownOpen={setIsDropdownOpen}
        isUpdate={isUpdate}
        onUpdateBeatPlan={onUpdateBeatPlan}
        onCreateBeatPlan={onCreateBeatPlan}
        teamMemberIdQueryParams={teamMemberIdQueryParams ?? ''}
      />
      <BeatRouteDetails
        beatPlanList={beatPlanList}
        beatChangesList={beatChangesList}
        beatMiscellaneousChangesList={beatMiscellaneousChangesList}
        selectedDate={selectedDate}
        AddDeleteRow={AddDeleteRow}
        beatPlanType={beatPlanType}
        activePerodic={activePerodic}
        folders={folders}
        isMiscellaneousAllowed={isMiscellaneousAllowed}
        onBeatChange={onBeatChange}
        onAddmiscellaneousItem={onAddmiscellaneousItem}
        AddDeleteRowMiscellaneous={AddDeleteRowMiscellaneous}
        frequency={beatPlanningState?.frequency}
        getValidDatesList={getValidDatesList}
        AddDeleteNonPeriodicRow={AddDeleteNonPeriodicRow}
        beatNonPeroidicChangesList={beatNonPeroidicChangesList}
      />
    </div>
  );
};
