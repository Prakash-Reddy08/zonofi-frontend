import React, { useContext } from 'react';
import './BusinessMetrics.scss';
import {
  ThemeContext,
  SelectedReportDate,
  SHARED_SVGS,
  CustomSvg,
  DateFilter,
} from '@zonofi/shared';
import { useBusinessMetrics } from './hooks/useBusinessMetrics';
import { BusinessMetricsCard } from '../BusinessMetricCard/BusinessMetricCard';
import { DashboardAppliedFilters } from '../DashboardAppliedFilters/DashboardAppliedFilters';

interface BusinessMetricsProps {
  selectedDate: SelectedReportDate;
  compare: boolean;
}

export const BusinessMetrics: React.FC<BusinessMetricsProps> = ({
  selectedDate,
  compare,
}) => {
  const { theme } = useContext(ThemeContext);
  const {
    businesMetricsData,
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    // filtersOpen,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    onToggleFilter,
  } = useBusinessMetrics({
    selectedDate,
    compare,
  });

  const getSelection = () => {
    switch (selectedDate.label) {
      case DateFilter.Last_Month:
      case DateFilter.This_Month:
        return 'Month';
      case DateFilter.Last_Qtr:
      case DateFilter.This_Qtr:
        return 'Qtr';
      case DateFilter.Last_Week:
      case DateFilter.This_Week:
        return 'Week';
      default:
        return '';
    }
  };

  return (
    <div className="business-metrics-root">
      <div className="business-metrics-header">
        <div
          className="business-metrics-heading seller-font-size-heading"
          style={theme.fontConfig.semiBold}
        >
          Business Summary
        </div>
        <div className="metrics-filters">
          <div className="week-selection-filter">
            <div className="week-selection-check" />
            <div
              className="week-selection-text seller-font-size-regular"
              style={theme.fontConfig.regular}
            >
              Current Value
              {/* {selectedDate.label === DateFilter.TODAY ||
              selectedDate.label === DateFilter.YESTERDAY
                ? 'Today'
                : `This ${getSelection()}`} */}
            </div>
          </div>
          {compare && (
            <div className="week-selection-filter">
              <div className="week-selection-uncheck" />
              <div
                className="week-selection-text seller-font-size-regular"
                style={theme.fontConfig.regular}
              >
                Previous Value
                {/* {selectedDate.label === DateFilter.TODAY ||
                selectedDate.label === DateFilter.YESTERDAY
                  ? 'Yesterday'
                  : `Last ${getSelection()}`} */}
              </div>
            </div>
          )}
          <div
            className={
              filtersEdit ? 'filter-selection-active' : 'filter-selection'
            }
            onClick={onToggleFilter}
          >
            <CustomSvg
              svg={SHARED_SVGS.FilterNew}
              colors={{
                fill: '#6A6A6A',
              }}
              height={20}
              width={20}
            />
            <div
              className="filter-selection-heading  seller-font-size-regular"
              style={theme.fontConfig.regular}
            >
              Filter
            </div>
          </div>
        </div>
      </div>
      {filtersEdit && (
        <DashboardAppliedFilters
          appliedFiltersData={appliedFiltersData}
          fetchDashboardFiltersApi={fetchDashboardFiltersApi}
          dashboardFiltersData={dashboardFiltersData}
          updateDashboardFiltersApi={updateDashboardFiltersApi}
          filtersEdit={filtersEdit}
          setAppliedFiltersData={setAppliedFiltersData}
        />
      )}
      <div className="business-metrics-content">
        {businesMetricsData?.map((data, index) => (
          <>
            <BusinessMetricsCard
              metricsData={data}
              selectedDate={selectedDate}
              compare={compare}
              showHr={index === businesMetricsData?.length - 1 ? false : true}
            />
            {businesMetricsData?.length !== index + 1 && (
              <div className="bussiness-metric-card-divider" />
            )}
          </>
        ))}
      </div>
    </div>
  );
};
