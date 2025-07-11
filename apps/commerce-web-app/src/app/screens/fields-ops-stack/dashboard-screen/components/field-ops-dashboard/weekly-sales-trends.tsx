import React from 'react';
import ReactECharts from 'echarts-for-react';
import './weekly-sales-trends.scss';
import { useWeeklySalesTrends } from '../../hooks/use-weekly-sales-trends';
import { YearAndMonthPicker } from './year-month-picker';
import { Skeleton } from '@mui/material';
import { SearchableDropdown } from '@zonofi/shared';
import { MultiRouteSelect } from '@zonofi/beat-plans-stack';
export const WeeklySalesTrends: React.FC = () => {
  const {
    option,
    date,
    setDate,
    getWeeklySalesReportAPIResponse,
    fetchSegmentsData,
    selectedSegment,
    setSelectedSegment,
    allRoutesResponse,
    selectedFolderId,
    setSelectedFolderId,
  } = useWeeklySalesTrends();

  return (
    <div className="weekly-sales-trends">
      <div className="weekly-sales-trends-header">
        <div className="weekly-sales-trends-header-title primary-font-semibold">
          Weekly Sales Trends
        </div>
        <div className="weekly-sales-trends-header-right">
          <MultiRouteSelect
            options={allRoutesResponse?.data?.folders || []}
            selectedFolderId={selectedFolderId}
            showRoutes={false}
            setSelectedFolderId={setSelectedFolderId}
          />
          <SearchableDropdown
            fetchOptions={fetchSegmentsData}
            onChange={(selected) => {
              setSelectedSegment({
                id: selected.id,
                name: selected.title,
              });
            }}
            value={{
              id: selectedSegment?.id,
              title: selectedSegment?.name,
            }}
            placeholder="All Segments"
          />
          <YearAndMonthPicker date={date} setDate={setDate} />
        </div>
      </div>
      {getWeeklySalesReportAPIResponse.isLoading ||
      allRoutesResponse.isLoading ? (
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
