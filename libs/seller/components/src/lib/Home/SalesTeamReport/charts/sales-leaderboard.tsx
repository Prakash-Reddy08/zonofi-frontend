import React, { useEffect } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  getUserData,
  useAppSelector,
  useSalesLeaderBoardMutation,
} from '@zonofi/seller-rtk-store';

export const SalesLeaderboard: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { inviteId: teamMemberId, workspaceId: sellerWorkspaceId } =
    useAppSelector(getUserData);

  const [getSalesLeaderboard, getSalesLeaderboardResponse] =
    useSalesLeaderBoardMutation();

  useEffect(() => {
    getSalesLeaderboard({
      endDate: endDate,
      startDate: startDate,
      sellerWorkspaceId: sellerWorkspaceId,
    });
  }, []);

  return (
    <HomeCard title="Sales Leaderboard">
      <div></div>
    </HomeCard>
  );
};
