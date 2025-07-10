import React from 'react';
import ReactECharts from 'echarts-for-react';
import './monthly-sales-trends.scss';
import { useMonthlySalesTrends } from '../../hooks/use-monthly-sales-trends';
export const MonthlySalesTrends = () => {
  const { option } = useMonthlySalesTrends();
  return (
    <div className="monthly-sales-trends">
      <div className="monthly-sales-trends-header">
        <div className="monthly-sales-trends-header-title primary-font-semibold">
          Monthly Sales Trends
        </div>
      </div>
      <ReactECharts option={option} style={{ minHeight: '500px' }} />
    </div>
  );
};
