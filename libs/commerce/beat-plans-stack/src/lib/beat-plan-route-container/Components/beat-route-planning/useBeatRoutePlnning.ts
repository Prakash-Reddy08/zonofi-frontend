import React, { useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import { createStaticRanges } from 'react-date-range';
import moment from 'moment';
import { addDays, addMonths } from 'date-fns';

interface BeatTeamMemberList {
  id: string;
  value: string;
  label: string;
}

export const useBeatRoutePlnning = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTeamMembers, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [teamMembersList, setTeamMemberList] = useState<BeatTeamMemberList[]>(
    []
  );

  const customStaticRanges = createStaticRanges([
    {
      label: 'Next Week (7 Days)',
      range: () => ({
        startDate: new Date(),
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

  const frequencyList = [
    { label: 'Weekly', value: 'Weekly' },
    { label: 'BiWeekly', value: 'BiWeekly' },
    { label: 'Monthly', value: 'Monthly' },
  ];

  return {
    teamMembersList,
    frequencyList,
    customStaticRanges,
  };
};
