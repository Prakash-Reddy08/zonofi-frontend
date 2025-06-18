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
    beatPlanList,
    selectedDateRange,
  } = useBeatPlanRouteContainerHook();

  return (
    <div className="beat-plan-container">
      <BeatPlanCreateHeader />
      <BeatPlanning
        teamMembersList={teamMembersList}
        frequencyList={frequencyList}
        customStaticRanges={customStaticRanges}
        beatPlanningState={beatPlanningState}
        onChange={onChange}
        setActivePerodic={setActivePerodic}
        activePerodic={activePerodic}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        isDropdownOpen={isDropdownOpen}
        selectedDateRange={selectedDateRange}
        setIsDropdownOpen={setIsDropdownOpen}
      />
      <BeatRouteDetails
        beatListEachDetails={beatPlanList?.beatDetailsList}
        miscellaneousList={beatPlanList?.miscellaneousList}
        beatChangesList={beatChangesList}
        selectedDate={selectedDate}
        AddDeleteRow={AddDeleteRow}
        activePerodic={activePerodic}
      />
    </div>
  );
};
