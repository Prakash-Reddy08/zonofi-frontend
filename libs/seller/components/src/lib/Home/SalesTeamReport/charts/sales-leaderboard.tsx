import React, { useContext, useEffect } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  getWorkspaceId,
  useAppSelector,
  useSalesLeaderBoardMutation,
} from '@zonofi/seller-rtk-store';
import {
  Avatar,
  ChartSkeleton,
  ThemeContext,
  colors,
  hash,
} from '@zonofi/shared';
import { SVGS } from '../../../Assets';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';

export const SalesLeaderboard: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchSalesLeaderboard, fetchSalesLeaderboardResponse] =
    useSalesLeaderBoardMutation();

  useEffect(() => {
    fetchSalesLeaderboard({
      endDate: endDate,
      startDate: startDate,
      sellerWorkspaceId: workspaceId,
    });
  }, [startDate, endDate]);

  const backGrounds = [
    colors.avatarColor1.color,
    colors.avatarColor2.color,
    colors.avatarColor3.color,
    colors.avatarColor4.color,
    colors.avatarColor5.color,
    colors.avatarColor6.color,
    colors.avatarColor7.color,
    colors.avatarColor8.color,
    colors.avatarColor9.color,
    colors.avatarColor10.color,
  ];

  const getBgColor = (title) => {
    return backGrounds[hash(title, backGrounds.length)];
  };

  return (
    <HomeCard title="Sales Leaderboard">
      {fetchSalesLeaderboardResponse?.isLoading ? (
        <div className="daily-sales-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : fetchSalesLeaderboardResponse?.isError ||
        fetchSalesLeaderboardResponse?.data?.leaderboard?.length === 0 ? (
        <span
          className="daily-sales-no-data"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <div className="sales-leaderboard">
          <div className="sales-leaderboard-container">
            {fetchSalesLeaderboardResponse.data?.leaderboard
              ?.slice(0, 1)
              .map((data, index) => (
                <div
                  key={index}
                  style={{
                    ...theme.fontConfig.semiBold,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  {index === 0 && <img src={SVGS.Star1} width={45} />}
                  <div style={{ display: 'flex', gap: 4 }}>
                    <div
                      className="sales-leaderboard-custom-avatar"
                      style={{ backgroundColor: getBgColor(data?.name) }}
                    >
                      {data?.name?.substring(0, 2)}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span>{data?.name}</span>
                      <span>{getCalculatedAmount(data?.totalValue)}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
          <div className="sales-leaderboard-container">
            {fetchSalesLeaderboardResponse.data?.leaderboard
              ?.slice(1, 3)
              .map((data, index) => (
                <div
                  key={index}
                  style={{
                    ...theme.fontConfig.semiBold,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  {index === 0 && <img src={SVGS.Star2} width={45} />}
                  {index === 1 && <img src={SVGS.Star3} width={45} />}
                  <div style={{ display: 'flex', gap: 4 }}>
                    <div
                      className="sales-leaderboard-custom-avatar"
                      style={{ backgroundColor: getBgColor(data?.name) }}
                    >
                      {data?.name?.substring(0, 2)}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span>{data?.name}</span>
                      <span>{getCalculatedAmount(data?.totalValue)}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </HomeCard>
  );
};
