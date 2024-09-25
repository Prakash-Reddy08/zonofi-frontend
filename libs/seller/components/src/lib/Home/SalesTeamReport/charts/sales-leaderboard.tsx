import React, { useContext, useEffect, } from 'react';
import { useNavigate } from 'react-router-dom';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useSalesLeaderBoardMutation,
} from '@zonofi/seller-rtk-store';
import { ChartSkeleton, ThemeContext, colors } from '@zonofi/shared';
import { SVGS } from '../../../Assets';
import { getCalculatedAmount, hash } from '@zonofi/common';

export const SalesLeaderboard: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const loggedInUserType = useGetLoggedInUserType();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchSalesLeaderboard, fetchSalesLeaderboardResponse] =
    useSalesLeaderBoardMutation();

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      fetchSalesLeaderboard({
        endDate: endDate,
        startDate: startDate,
        sellerWorkspaceId: workspaceId,
        cfaId: cfaId,
      });
    } else {
      fetchSalesLeaderboard({
        endDate: endDate,
        startDate: startDate,
        sellerWorkspaceId: workspaceId,
      });
    }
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

  const icons = [SVGS.Star1, SVGS.Star2, SVGS.Star3];

  const getBgColor = (title) => {
    return backGrounds[hash(title, backGrounds.length)];
  };

  return (
    <HomeCard title="Sales Leaderboard" headerBtnText="Sales Leader board"
    onClickTitleBtn={() => {
      navigate('/admin/sales-leaderboard-reports');
    }}
    >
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
          {fetchSalesLeaderboardResponse.data?.leaderboard
            ?.slice(0, 3)
            ?.map((item, index) => {
              return (
                <div
                  key={index}
                  style={{
                    ...theme.fontConfig.semiBold,
                    display: 'flex',
                    gap: 10,
                  }}
                >
                  {<img src={icons[index]} width={45} />}
                  <div style={{ display: 'flex', gap: 4 }}>
                    <div
                      className="sales-leaderboard-custom-avatar"
                      style={{ backgroundColor: getBgColor(item?.name) }}
                    >
                      {item?.name?.substring(0, 2)}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span>{item?.name}</span>
                      <span>
                        {getCalculatedAmount(
                          (Number(item?.totalValue) / 100)?.toString()
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </HomeCard>
  );
};
