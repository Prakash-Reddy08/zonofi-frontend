import React, { useContext, useEffect } from 'react';
import './RevenueMetrics.scss';
import { MiniHomeCard } from '../MiniHomeCard/MiniHomeCard';
import { ThemeContext, TogglePopUp, globalStyles } from '@zonofi/shared';
import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useRevenueReportMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount, getCalculatedAmount } from '@zonofi/common';
import { PNGS } from '../../Assets';
import { Skeleton } from '@mui/material';

export const RevenueMetrics: React.FC<any> = () => {
  const { theme } = useContext(ThemeContext);
  const [fetchRevenueReport, fetchRevenueReportResponse] =
    useRevenueReportMutation();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);
  const loggedInUserType = useGetLoggedInUserType();

  const getValue = (value: number, heading: string) => {
    return (
      <div
        style={{
          ...globalStyles.flexRowAlCenterJcFlexStart,
          ...globalStyles.displayFlex,
          ...globalStyles.mB8,
        }}
      >
        <span
          style={{ ...theme.fontConfig.semiBold }}
          className="revenue-metric-heading"
        >
          {fetchRevenueReportResponse?.isLoading ? (
            <Skeleton animation="wave" variant="text" width={100} />
          ) : value ? (
            getCalculatedAmount((value / 100)?.toString())
          ) : (
            getCalculatedAmount('0')
          )}
        </span>
        <TogglePopUp
          heading={heading}
          value={getFormattedAmount(Number(value) / 100)}
        />
      </div>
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
    if (loggedInUserType === 'cfa') {
      fetchRevenueReport({
        revenueDate: moment().format('yyyy-MM-DD'),
        sellerWorkspaceId: workspaceId,
        cfaId: cfaId,
      });
    } else {
      fetchRevenueReport({
        revenueDate: moment().format('yyyy-MM-DD'),
        sellerWorkspaceId: workspaceId,
      });
    }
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
          {getValue(
            fetchRevenueReportResponse?.data?.revenueFY?.totalValue,
            `Revenue ${
              fetchRevenueReportResponse?.data?.financialYear
                ? `FY ${fetchRevenueReportResponse?.data?.financialYear}`
                : ''
            } `
          )}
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
            fetchRevenueReportResponse?.data?.revenueCurrentMonth?.totalValue,
            `Revenue Current Month (${moment()
              .startOf('month')
              .format('MMMM')
              ?.substring(0, 3)})`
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
          {getValue(
            fetchRevenueReportResponse?.data?.aovFY?.avgTotalValue,
            `Average Order Value (AOV) ${
              fetchRevenueReportResponse?.data?.financialYear
                ? `FY ${fetchRevenueReportResponse?.data?.financialYear}`
                : ''
            }`
          )}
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
            fetchRevenueReportResponse?.data?.aovCurrentMonth?.avgOrderValue,
            `Average Order Value (AOV) Current Month (${moment()
              .startOf('month')
              .format('MMMM')
              ?.substring(0, 3)})`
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
