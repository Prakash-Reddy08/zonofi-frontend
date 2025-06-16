import React, { useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';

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
  // const teamMembersList = [
  //   { label: 'Alice Johnson', value: 'alice_johnson' },
  //   { label: 'Michael Smith', value: 'michael_smith' },
  //   { label: 'Ravi Patel', value: 'ravi_patel' },
  //   { label: 'Emily Chen', value: 'emily_chen' },
  //   { label: 'Carlos Martinez', value: 'carlos_martinez' },
  //   { label: 'Fatima Al-Farsi', value: 'fatima_al_farsi' },
  //   { label: "James O'Connor", value: 'james_oconnor' },
  //   { label: 'Sophie Müller', value: 'sophie_muller' },
  //   { label: 'Liam Nguyen', value: 'liam_nguyen' },
  //   { label: 'Aisha Abiola', value: 'aisha_abiola' },
  // ];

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
  };
};
