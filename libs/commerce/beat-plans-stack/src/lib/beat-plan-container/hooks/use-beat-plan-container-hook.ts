import {
  EpochScreenType,
  getEpochRangeWithScreen,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  BeatPlanFrequency,
  BeatPlanList,
  BeatCustomerDetails,
  useCreateBeatPlanByCustomerMutation,
  useCreateBeatPlanByRouteMutation,
  useLazyGetAllGroupsQuery,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useState } from 'react';
import { DateFilter, SelectedDateRange, getDateFilter } from '@zonofi/shared';
import { addDays, addMonths } from 'date-fns';
import { enumToList } from '@zonofi/common';
import { createStaticRanges } from 'react-date-range';
import moment from 'moment';
import _ from 'lodash';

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
  const [getAllGroups, allGroupsResponse] = useLazyGetAllGroupsQuery();

  const [beatPlanList, setBeatPlanList] = useState<BeatPlanList>({
    miscellaneousList: [],
    beatDetailsList: [],
  });

  const [customerSearchText, setCustomerSearchText] = useState('');

  const [createBeatPlanByCustomer, beatPlanByCustomerResponse] =
    useCreateBeatPlanByCustomerMutation();
  const [createBeatPlanByRoute, beatPlanByRouteResponse] =
    useCreateBeatPlanByRouteMutation();
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();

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
  const [selectedDate, setSelectedDate] = useState<{
    startDate: any;
    endDate: any;
  }>({
    startDate: selectedDateRange.startDate,
    endDate: selectedDateRange.endDate,
  });

  const fetchAllGroups = () => {
    getAllGroups({
      sellerWorkspaceId: workspaceId,
    });
  };

  const getCustomerSearchList = () => {
    const payloadObj = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      ...(customerSearchText && !_.isEmpty(customerSearchText)
        ? { searchKey: customerSearchText }
        : {}),
    };
    fetchCustomerSearchList(payloadObj);
  };

  useEffect(() => {
    fetchAllGroups();
  }, []);

  useEffect(() => {
    getCustomerSearchList();
  }, [customerSearchText]);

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
        const updatedBeatDetailsList: BeatCustomerDetails[] = [
          ...(prevBeatPlanList?.beatDetailsList || []),
        ];
        const selectedBeat = { ...updatedBeatDetailsList[index] };
        const updatedEachBeatPlanList = [...selectedBeat.eachBeatPlanList];
        updatedEachBeatPlanList[childKey] = {
          ...updatedEachBeatPlanList[childKey],
          [updatedKey]: updateValue,
        };
        selectedBeat.eachBeatPlanList = updatedEachBeatPlanList;

        updatedBeatDetailsList[index] = selectedBeat;
        return {
          ...prevBeatPlanList,
          beatDetailsList: updatedBeatDetailsList,
        };
      });
    },
    []
  );

  const beatMiscellaneousChangesList = useCallback(
    (index: number, updatedKey: string, updateValue: any, childKey: number) => {
      setBeatPlanList((prevBeatPlanList: BeatPlanList) => {
        const updatedMiscellaneousList: BeatCustomerDetails[] = [
          ...(prevBeatPlanList?.miscellaneousList || []),
        ];
        const selectedMiscellaneous = { ...updatedMiscellaneousList[index] };
        const updatedEachMiscellaneousList = [
          ...selectedMiscellaneous.eachBeatPlanList,
        ];
        updatedEachMiscellaneousList[childKey] = {
          ...updatedEachMiscellaneousList[childKey],
          [updatedKey]: updateValue,
        };
        selectedMiscellaneous.eachBeatPlanList = updatedEachMiscellaneousList;

        updatedMiscellaneousList[index] = selectedMiscellaneous;
        return {
          ...prevBeatPlanList,
          miscellaneousList: updatedMiscellaneousList,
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

  const customersData = {
    data: customerSearchListRes?.data?.customers ?? [],
    isLoading:
      customerSearchListRes?.isLoading || customerSearchListRes?.isLoading,
    setSearchText: setCustomerSearchText,
  };

  return {
    teamMembersList,
    frequencyList,
    customStaticRanges,
    selectedDate,
    setSelectedDate,
    isDropdownOpen,
    beatPlanningState,
    beatPlanList,
    setBeatPlanList,
    setBeatPlanningState,
    AddDeleteRow,
    beatChangesList,
    beatMiscellaneousChangesList,
    onChange,
    activePerodic,
    setActivePerodic,
    selectedDateRange,
    setIsDropdownOpen,
    folders: allGroupsResponse?.data?.folders ?? [],
    customersData,
  };
};
