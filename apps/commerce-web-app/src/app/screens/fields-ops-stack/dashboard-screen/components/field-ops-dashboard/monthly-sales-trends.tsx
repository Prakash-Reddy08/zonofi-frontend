import React from 'react';
import ReactECharts from 'echarts-for-react';
import './monthly-sales-trends.scss';
import { useMonthlySalesTrends } from '../../hooks/use-monthly-sales-trends';
import 'react-datepicker/dist/react-datepicker.css';
import { Skeleton } from '@mui/material';
import { MultiRouteSelect } from '@zonofi/beat-plans-stack';
import { YearMonthDropdown } from './year-month-dropdown';
export const MonthlySalesTrends = () => {
  const {
    option,
    getMonthlySalesReportAPIResponse,
    metricChips,
    setMetricChips,
    allRoutesResponse,
    selectedFolderId,
    setSelectedFolderId,
    yearAndMonth,
    setYearAndMonth,
  } = useMonthlySalesTrends();

  return (
    <div className="monthly-sales-trends">
      <div className="monthly-sales-trends-header">
        <div className="monthly-sales-trends-header-title primary-font-semibold">
          Monthly Sales Trends
        </div>
        <div className="monthly-sales-trends-header-right">
          <MultiRouteSelect
            options={allRoutesResponse?.data?.folders || []}
            selectedFolderId={selectedFolderId}
            showRoutes={false}
            setSelectedFolderId={setSelectedFolderId}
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
      {getMonthlySalesReportAPIResponse.isLoading ||
      allRoutesResponse.isLoading ? (
        <Skeleton
          animation="wave"
          variant="text"
          sx={{ flex: '1 1 0', minHeight: '500px' }}
        />
      ) : !getMonthlySalesReportAPIResponse?.data?.route ||
        !getMonthlySalesReportAPIResponse?.data?.route?.route?.length ? (
        <div className="monthly-sales-empty-view primary-font-semibold">
          No Data Found
        </div>
      ) : (
        <ReactECharts option={option} style={{ minHeight: '500px' }} />
      )}
      <div className="monthly-sales-trends-metric-chips">
        {metricChips.map((chip) => {
          return (
            <div
              className={`monthly-sales-trends-metric-chip primary-font-regular ${
                chip.isSelected ? 'selected' : ''
              }`}
              onClick={() => {
                setMetricChips((prev) => {
                  return prev.map((i) => {
                    if (i.id === chip.id) {
                      return {
                        ...i,
                        isSelected: true,
                      };
                    } else {
                      return {
                        ...i,
                        isSelected: false,
                      };
                    }
                  });
                });
              }}
            >
              {chip.name}
            </div>
          );
        })}
      </div>
    </div>
  );
};
