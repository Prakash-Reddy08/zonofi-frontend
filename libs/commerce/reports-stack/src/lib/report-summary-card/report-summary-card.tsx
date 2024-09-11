import React, { useContext } from 'react';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './styles.scss';
interface SummaryData {
  title: string;
  value: any;
  percentage: number;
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

  const isAbs = summaryData?.percentage < 0;
  return (
    <div className="order-card">
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#2E333C',
        }}
      >
        {summaryData?.title ?? ''}
      </span>
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '20px',
          color: '#414854',
        }}
      >
        {summaryData?.value}
      </span>
      {isShowPercentage && (
        <div style={{ display: 'flex' }}>
          <img
            alt="trending-up"
            src={isAbs ? SHARED_SVGS.TrendingDown : SHARED_SVGS.TrendingUp}
            style={{ marginRight: '4px' }}
          />
          <span>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '12px',
                color: isAbs ? '#DD360C' : '#3FC227',
              }}
            >
              {' '}
              {Math.abs(
                Math.round((summaryData?.percentage + Number.EPSILON) * 100) /
                  100
              )}
              {'% '}
            </span>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '12px',
                color: '#606060',
              }}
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
