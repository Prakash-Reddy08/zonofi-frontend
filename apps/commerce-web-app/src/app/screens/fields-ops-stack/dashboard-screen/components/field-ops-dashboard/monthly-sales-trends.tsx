import React from 'react';
import ReactECharts from 'echarts-for-react';
import './monthly-sales-trends.scss';
import { useMonthlySalesTrends } from '../../hooks/use-monthly-sales-trends';
import 'react-datepicker/dist/react-datepicker.css';
import { Skeleton } from '@mui/material';
import { MultiRouteSelect } from '@zonofi/beat-plans-stack';
import { YearMonthDropdown } from './year-month-dropdown';
import { CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import { EmptyViewMessage } from './empty-view-message';
import { useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();
  return (
    <div className="monthly-sales-trends">
      <div className="monthly-sales-trends-header">
        <div className="monthly-sales-trends-header-title primary-font-semibold">
          Monthly Sales Trends
        </div>
        <div className="monthly-sales-trends-header-right">
          <MultiRouteSelect
            options={allRoutesResponse?.data?.[0]?.folders || []}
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
      ) : (
        <div
          style={{
            height: '100%',
            minHeight: '500px',
            position: 'relative',
          }}
        >
          <ReactECharts
            option={option}
            style={{
              height: '100%',
              width: '100%',
              opacity:
                !getMonthlySalesReportAPIResponse?.data?.route ||
                !getMonthlySalesReportAPIResponse?.data?.route?.route?.length
                  ? 0.4
                  : 1,
            }}
            notMerge={true} // Ensures chart updates correctly with new data
            lazyUpdate={true} // Prevent unnecessary re-renders during minor state changes
          />
          {(!getMonthlySalesReportAPIResponse?.data?.route?.route ||
            getMonthlySalesReportAPIResponse?.data?.route?.route?.length ===
              0) && (
            <EmptyViewMessage
              onClick={() => {
                navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_PLANS);
              }}
              type="monthly"
            />
          )}
        </div>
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
