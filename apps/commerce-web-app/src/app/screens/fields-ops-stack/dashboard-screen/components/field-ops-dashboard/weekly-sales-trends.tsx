import React from 'react';
import ReactECharts from 'echarts-for-react';
import './weekly-sales-trends.scss';
import { useWeeklySalesTrends } from '../../hooks/use-weekly-sales-trends';
import { Skeleton } from '@mui/material';
import { CFA_COMMERCE_APP_ROUTES, SearchableDropdown } from '@zonofi/shared';
import { MultiRouteSelect } from '@zonofi/beat-plans-stack';
import { YearMonthDropdown } from './year-month-dropdown';
import { EmptyViewMessage } from './empty-view-message';
import { useNavigate } from 'react-router-dom';
export const WeeklySalesTrends: React.FC = () => {
  const {
    option,
    getWeeklySalesReportAPIResponse,
    fetchSegmentsData,
    selectedSegment,
    setSelectedSegment,
    allRoutesResponse,
    selectedFolderId,
    setSelectedFolderId,
    yearAndMonth,
    setYearAndMonth,
    setSelectedFolderName,
  } = useWeeklySalesTrends();
  const navigate = useNavigate();

  return (
    <div className="weekly-sales-trends">
      <div className="weekly-sales-trends-header">
        <div className="weekly-sales-trends-header-title primary-font-semibold">
          Weekly Sales Trends
        </div>
        <div className="weekly-sales-trends-header-right">
          <MultiRouteSelect
            options={allRoutesResponse?.data?.[0]?.folders || []}
            selectedFolderId={selectedFolderId}
            showRoutes={false}
            setSelectedFolderId={setSelectedFolderId}
            setSelectedFolderName={setSelectedFolderName}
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
          <YearMonthDropdown
            year={yearAndMonth.year}
            month={yearAndMonth.month}
            handleChange={(year, month) => {
              setYearAndMonth({
                month,
                year,
              });
            }}
          />
        </div>
      </div>
      {getWeeklySalesReportAPIResponse.isLoading ||
      allRoutesResponse.isLoading ? (
        <Skeleton
          animation="wave"
          variant="text"
          sx={{ flex: '1 1 0', minHeight: '400px' }}
        />
      ) : (
        <div className="weekly-sales-trends-chart">
          <ReactECharts
            option={option}
            style={{
              height: '400px',
              width: '100%',
              opacity: getWeeklySalesReportAPIResponse.data?.week?.length
                ? 1
                : 0.4,
            }}
          />
          {!getWeeklySalesReportAPIResponse.data?.week?.length && (
            <EmptyViewMessage
              onClick={() => {
                navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_PLANS);
              }}
              type="weekly"
            />
          )}
        </div>
      )}
    </div>
  );
};
