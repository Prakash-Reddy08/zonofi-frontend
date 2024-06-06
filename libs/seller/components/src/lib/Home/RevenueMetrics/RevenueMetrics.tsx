import React, { useContext, useEffect } from 'react';
import './RevenueMetrics.scss';
import { MiniHomeCard } from '../MiniHomeCard/MiniHomeCard';
import { ThemeContext } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useRevenueReportMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import { PNGS } from '../../Assets';
import { Skeleton } from '@mui/material';

export const RevenueMetrics: React.FC<any> = () => {
  const { theme } = useContext(ThemeContext);
  const [fetchRevenueReport, fetchRevenueReportResponse] =
    useRevenueReportMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

  const getValue = (value: any) => {
    return (
      <span
        style={{ ...theme.fontConfig.semiBold, marginBottom: 12 }}
        className="revenue-metric-heading"
      >
        {fetchRevenueReportResponse?.isLoading ? (
          <Skeleton animation="wave" variant="text" width={100} />
        ) : (
          getFormattedAmount(Number(value))
        )}
      </span>
    );
  };

  const getPercentage = (value: string | number, type: 'month' | 'year') => {
    value = Number(value);
    if (isNaN(value) || !value) {
      return null;
    }
    if (value > 0) {
      return (
        <span
          style={{
            ...theme.fontConfig.regular,
            color: '#808285',
          }}
          className="revenue-metric-sub-heading"
        >
          {fetchRevenueReportResponse?.isLoading ? (
            <Skeleton animation="wave" variant="text" width={130} />
          ) : (
            <>
              <span style={{ color: 'green' }}>{value?.toFixed(1)}%</span> Up
              from Last {type === 'year' ? `Year` : `Month`}
            </>
          )}
        </span>
      );
    } else {
      return (
        <span
          style={{
            ...theme.fontConfig.regular,
            color: '#808285',
          }}
          className="revenue-metric-sub-heading"
        >
          {fetchRevenueReportResponse?.isLoading ? (
            <Skeleton animation="wave" variant="text" width={130} />
          ) : (
            <>
              <span style={{ color: 'red' }}>{value?.toFixed(1)}%</span> Down
              from Last {type === 'year' ? `Year` : `Month`}
            </>
          )}
        </span>
      );
    }
  };

  useEffect(() => {
    fetchRevenueReport({
      revenueDate: moment().format('yyyy-MM-DD'),
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  return (
    <div>
      <div className="revenue-metrics-root">
        <MiniHomeCard>
          <div className="revenue-metric-section-1">
            <span
              style={{
                ...theme.fontConfig.regular,
                color: '#808285',
              }}
              className="revenue-metric-sub-heading"
            >
              Revenue <br />
              {fetchRevenueReportResponse?.isLoading ? (
                <Skeleton animation="wave" variant="text" width={80} />
              ) : fetchRevenueReportResponse?.data?.financialYear ? (
                <>{`FY ${fetchRevenueReportResponse?.data?.financialYear}`}</>
              ) : null}
            </span>

            <img src={PNGS.ReportIcon1} />
          </div>
          {getValue(fetchRevenueReportResponse?.data?.revenueFY?.totalValue)}
          {getPercentage(
            fetchRevenueReportResponse?.data?.revenueFY?.percentIncrease,
            'year'
          )}
        </MiniHomeCard>
        <MiniHomeCard>
          <div className="revenue-metric-section-1">
            <span
              style={{
                ...theme.fontConfig.regular,
                color: '#808285',
              }}
              className="revenue-metric-sub-heading"
            >
              Revenue <br />
              Current Month (
              {moment().startOf('month').format('MMMM')?.substring(0, 3)})
            </span>

            <img src={PNGS.ReportIcon2} />
          </div>
          {getValue(
            fetchRevenueReportResponse?.data?.revenueCurrentMonth?.totalValue
          )}

          {getPercentage(
            fetchRevenueReportResponse?.data?.revenueCurrentMonth
              ?.percentIncrease,
            'month'
          )}
        </MiniHomeCard>
        <MiniHomeCard>
          <div className="revenue-metric-section-1">
            <span
              style={{
                ...theme.fontConfig.regular,
                color: '#808285',
              }}
              className="revenue-metric-sub-heading"
            >
              Average Order Value (AOV) <br />
              {fetchRevenueReportResponse?.isLoading ? (
                <Skeleton animation="wave" variant="text" width={80} />
              ) : fetchRevenueReportResponse?.data?.financialYear ? (
                <>{`FY ${fetchRevenueReportResponse?.data?.financialYear}`}</>
              ) : null}
            </span>

            <img src={PNGS.ReportIcon3} />
          </div>
          {getValue(fetchRevenueReportResponse?.data?.aovFY?.avgTotalValue)}
          {getPercentage(
            fetchRevenueReportResponse?.data?.aovFY?.percentIncrease,
            'year'
          )}
        </MiniHomeCard>
        <MiniHomeCard>
          <div className="revenue-metric-section-1">
            <span
              style={{
                ...theme.fontConfig.regular,
                color: '#808285',
              }}
              className="revenue-metric-sub-heading"
            >
              Average Order Value (AOV) <br />
              Current Month (
              {moment().startOf('month').format('MMMM')?.substring(0, 3)})
            </span>

            <img src={PNGS.ReportIcon4} />
          </div>
          {getValue(
            fetchRevenueReportResponse?.data?.aovCurrentMonth?.avgOrderValue
          )}
          {getPercentage(
            fetchRevenueReportResponse?.data?.aovCurrentMonth?.percentIncrease,
            'month'
          )}
        </MiniHomeCard>
      </div>
    </div>
  );
};
