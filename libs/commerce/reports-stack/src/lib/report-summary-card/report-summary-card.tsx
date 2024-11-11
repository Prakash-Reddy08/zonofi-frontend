import React, { useContext } from 'react';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import './styles.scss';
interface SummaryData {
  title: string;
  value: any;
  percentage?: number;
}

interface ReportSummaryCardProps {
  summaryData: SummaryData;
  isShowPercentage?: boolean;
}

export const ReportSummaryCard: React.FC<ReportSummaryCardProps> = ({
  summaryData,
  isShowPercentage = true,
}) => {
  const { theme } = useContext(ThemeContext);

  const isAbs = summaryData?.percentage ? summaryData?.percentage < 0 : false;
  return (
    <div className="order-card">
      <span
        style={{
          ...theme.fontConfig.regular,
        }}
        className="report-summary-card-header"
      >
        {summaryData?.title ?? ''}
      </span>
      <span
        style={{
          ...theme.fontConfig.semiBold,
        }}
        className="report-summary-card-description"
      >
        {summaryData?.value}
      </span>
      {isShowPercentage && (
        <div style={{ ...globalStyles.displayFlex }}>
          <img
            alt="trending-up"
            src={isAbs ? SHARED_SVGS.TrendingDown : SHARED_SVGS.TrendingUp}
            style={{ marginRight: '4px' }}
          />
          <span>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.font12,
                color: isAbs ? '#DD360C' : '#3FC227',
              }}
            >
              {' '}
              {Math.abs(
                Math.round(
                  (summaryData?.percentage
                    ? summaryData?.percentage
                    : 0 + Number.EPSILON) * 100
                ) / 100
              )}
              {'% '}
            </span>
            <span
              style={{
                ...theme.fontConfig.semiBold,
              }}
              className="report-percentage-description"
            >
              {isAbs ? ' Down from Yesterday' : ' Up from Yesterday'}
            </span>
          </span>
        </div>
      )}
    </div>
  );
};

export default ReportSummaryCard;
