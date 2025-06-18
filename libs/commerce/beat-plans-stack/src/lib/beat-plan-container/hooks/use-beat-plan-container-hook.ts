import {
  EpochScreenType,
  getEpochRangeWithScreen,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  BeatPlanFrequency,
  BeatPlanList,
  BeatCustomerDetails,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useState } from 'react';
import { DateFilter, SelectedDateRange, getDateFilter } from '@zonofi/shared';
import { addDays, addMonths } from 'date-fns';
import { enumToList } from '@zonofi/common';
import { createStaticRanges } from 'react-date-range';
import moment from 'moment';

export interface ListInputItem {
  id?: string;
  value?: string;
  label?: string;
}

export interface BeatPlanningState {
  teamMember: ListInputItem;
  startDate: string;
  endDate: string;
  frequency: BeatPlanFrequency;
}

const beatPlanningInitialState = {
  teamMember: { id: '', value: '', label: '' },
  startDate: '',
  endDate: '',
  frequency: BeatPlanFrequency.Weekly,
};

export const useBeatPlanRouteContainerHook = () => {
  const [beatPlanningState, setBeatPlanningState] = useState<BeatPlanningState>(
    beatPlanningInitialState
  );

  const [beatPlanList, setBeatPlanList] = useState<BeatPlanList>({
    miscellaneousList: [],
    beatDetailsList: [],
  });

  const frequencyList = enumToList(BeatPlanFrequency);

  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const [activePerodic, setActivePerodic] = useState<boolean>(true);
  const [fetchTeamMembers, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [teamMembersList, setTeamMemberList] = useState<ListInputItem[]>([]);

  const workspaceId = useAppSelector(getWorkspaceId);

  const selectedDateRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.CREATE_BEAT_PLAN)
  );
  const [selectedDate, setSelectedDate] = useState<SelectedDateRange>({
    label: getDateFilter(
      selectedDateRange.startDate,
      selectedDateRange.endDate
    ),
    range: () => ({
      startDate: selectedDateRange.startDate,
      endDate: selectedDateRange.endDate,
      key: 'selection',
      label: DateFilter.This_Week,
    }),
  });

  useEffect(() => {
    let newBeatPlanData: BeatCustomerDetails[] = [];
    const iterateRange = (start: number, end: number) => {
      for (let i = start; i <= end; i++) {
        const date = addDays(new Date(), i);
        const fullDay = date.toLocaleDateString('en-US', { weekday: 'long' });
        const formattedDate = moment(date).format('DD/MM/YYYY');
        newBeatPlanData.push({
          date: formattedDate,
          day: fullDay,
          eachBeatPlanList: [
            {
              customers: {
                id: '',
                name: '',
              },
              type: {
                id: '',
                name: '',
              },
            },
          ],
        });
      }
    };
    if (beatPlanningState?.frequency === BeatPlanFrequency.Weekly) {
      iterateRange(0, 6);
    } else if (beatPlanningState?.frequency === BeatPlanFrequency.Bi_Weekly) {
      iterateRange(0, 14);
    } else if (beatPlanningState?.frequency === BeatPlanFrequency.Monthly) {
      iterateRange(0, 30);
    }
    setBeatPlanList({
      miscellaneousList: beatPlanList?.miscellaneousList,
      beatDetailsList: newBeatPlanData,
    });
  }, [beatPlanningState?.frequency]);

  const onChange = useCallback((key: string, value: string) => {
    setBeatPlanningState({ ...beatPlanningState, [key]: value });
  }, []);

  const beatChangesList = useCallback(
    (index: number, updatedKey: string, updateValue: any, childKey: number) => {
      setBeatPlanList((prevBeatPlanList: BeatPlanList) => {
        // Step 1: Clone the beatDetailsList
        const updatedBeatDetailsList: BeatCustomerDetails[] = [
          ...(prevBeatPlanList?.beatDetailsList || []),
        ];

        // Step 2: Get the specific BeatCustomerDetails by index
        const selectedBeat = { ...updatedBeatDetailsList[index] };

        // Step 3: Clone and update eachBeatPlanList
        const updatedEachBeatPlanList = [...selectedBeat.eachBeatPlanList];
        updatedEachBeatPlanList[childKey] = {
          ...updatedEachBeatPlanList[childKey],
          [updatedKey]: updateValue,
        };

        // Step 4: Update the selected beat object with the modified list
        selectedBeat.eachBeatPlanList = updatedEachBeatPlanList;

        // Step 5: Update the array with the modified beat object
        updatedBeatDetailsList[index] = selectedBeat;

        // Step 6: Return the updated state
        return {
          ...prevBeatPlanList,
          beatDetailsList: updatedBeatDetailsList,
        };
      });
    },
    []
  );
  const AddDeleteRow = (index: number, action: string, childKey: number) => {
    setBeatPlanList((prevBeatRouteList: any) => {
      const updatedCustomerDetailsList = [
        ...(prevBeatRouteList?.beatDetailsList || []),
      ];
      const target = { ...updatedCustomerDetailsList[index] };
      const eachBeatPlanList = [...target.eachBeatPlanList];
      if (action === 'Add') {
        eachBeatPlanList.push({
          customers: { id: '', name: '' },
          type: { id: '', name: '' },
        });
      } else {
        eachBeatPlanList.splice(childKey, 1);
      }
      target.eachBeatPlanList = eachBeatPlanList;
      updatedCustomerDetailsList[index] = target;

      return {
        ...prevBeatRouteList,
        beatDetailsList: updatedCustomerDetailsList,
      };
    });
  };

  const customStaticRanges = createStaticRanges([
    {
      label: 'Next Week (7 Days)',
      range: () => ({
        startDate: addDays(new Date(), 6),
        endDate: addDays(new Date(), 6),
        key: 'selection',
        label: 'Next Week',
      }),
    },
    {
      label: 'Next Biweekly (14 Days)',
      range: () => ({
        startDate: new Date(),
        endDate: addDays(new Date(), 13),
        key: 'selection',
        label: 'Next Biweekly',
      }),
    },
    {
      label: 'Next Month (Calendar Month Ahead)',
      range: () => ({
        startDate: new Date(),
        endDate: addMonths(new Date(), 1),
        key: 'selection',
        label: 'Next Month',
      }),
    },
  ]);
  useEffect(() => {
    if (teamMemberResponse?.isSuccess) {
      const deserveTeamData = teamMemberResponse?.data?.map(
        (eachTeamMember) => {
          return {
            id: eachTeamMember?.id,
            value: eachTeamMember?.name,
            label: eachTeamMember?.name,
          };
        }
      );
      setTeamMemberList(deserveTeamData);
    }
  }, [teamMemberResponse]);

  useEffect(() => {
    fetchTeamMembers({
      workspaceId,
      includeTeamCustomersMapping: true,
    });
  }, []);

  return {
    teamMembersList,
    frequencyList,
    customStaticRanges,
    selectedDate,
    setSelectedDate,
    isDropdownOpen,
    setIsDropdownOpen,
    beatPlanningState,
    beatPlanList,
    setBeatPlanList,
    setBeatPlanningState,
    AddDeleteRow,
    beatChangesList,
    onChange,
    activePerodic,
    setActivePerodic,
    selectedDateRange,
  };
};
