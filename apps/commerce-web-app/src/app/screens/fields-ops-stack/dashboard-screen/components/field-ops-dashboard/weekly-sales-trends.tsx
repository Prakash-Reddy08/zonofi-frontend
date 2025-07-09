import React from 'react';
import ReactECharts from 'echarts-for-react';
import './weekly-sales-trends.scss';
import { useWeeklySalesTrends } from '../../hooks/use-weekly-sales-trends';
export const WeeklySalesTrends: React.FC = () => {
  const { option } = useWeeklySalesTrends();

  return (
    <div className="weekly-sales-trends">
      <div className="weekly-sales-trends-header">
        <div className="weekly-sales-trends-header-title primary-font-semibold">
          Weekly Sales Trends
        </div>
      </div>
      <ReactECharts
        option={option}
        style={{ height: '400px', width: '100%' }}
      />
    </div>
  );
};
