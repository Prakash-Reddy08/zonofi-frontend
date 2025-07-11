import React from 'react';
import ReactECharts from 'echarts-for-react';
import './weekly-sales-trends.scss';
import { useWeeklySalesTrends } from '../../hooks/use-weekly-sales-trends';
import { YearAndMonthPicker } from './year-month-picker';
import { Skeleton } from '@mui/material';
export const WeeklySalesTrends: React.FC = () => {
  const { option, date, setDate, getWeeklySalesReportAPIResponse } =
    useWeeklySalesTrends();

  return (
    <div className="weekly-sales-trends">
      <div className="weekly-sales-trends-header">
        <div className="weekly-sales-trends-header-title primary-font-semibold">
          Weekly Sales Trends
        </div>
        <div className="monthly-sales-trends-header-right">
          <YearAndMonthPicker date={date} setDate={setDate} />
        </div>
      </div>
      {getWeeklySalesReportAPIResponse.isLoading ? (
        <Skeleton
          animation="wave"
          variant="text"
          sx={{ flex: '1 1 0', minHeight: '400px' }}
        />
      ) : !getWeeklySalesReportAPIResponse?.data?.week ||
        !getWeeklySalesReportAPIResponse?.data?.week?.length ? (
        <div className="weekly-sales-empty-view primary-font-semibold">
          No Data Found
        </div>
      ) : (
        <ReactECharts
          option={option}
          style={{ height: '400px', width: '100%' }}
        />
      )}
    </div>
  );
};
