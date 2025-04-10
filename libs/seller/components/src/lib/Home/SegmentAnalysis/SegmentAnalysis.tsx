import {
  CustomSvg,
  SHARED_SVGS,
  SelectedDateRange,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { useSegmentAnalysis } from './hooks/useSegmentAnalysis';
import { SegmentAnalysisCard } from '../SegmentAnalysisCard/SegmentAnalysisCard';
import { DashboardAppliedFilters } from '../DashboardAppliedFilters/DashboardAppliedFilters';
import './SegmentAnalysis.scss';

interface SegmentAnalysisProps {
  selectedDate: SelectedDateRange;
  compare: boolean;
}

const MemoizedSegmentAnalysisCard = React.memo(
  SegmentAnalysisCard,
  (oldProps, newProps) => {
    return JSON.stringify(oldProps) === JSON.stringify(newProps);
  }
);

export const SegmentAnalysis: React.FC<SegmentAnalysisProps> = ({
  selectedDate,
  compare,
}) => {
  const { theme } = useContext(ThemeContext);

  const {
    fetchSegmentAnalysis,
    segmentAnalysisData,
    metric,
    setMetric,
    setComboView,
    comboView,
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    isFilterOptionsLoading,
    setDefaultDrillDown,
  } = useSegmentAnalysis({ selectedDate, compare });

  return (
    <div className="segment-analysis-root">
      <div className="segment-analysis-header">
        <div
          className="segment-analysis-heading seller-font-size-heading"
          style={theme.fontConfig.semiBold}
        >
          Segment Analysis
        </div>
        <div className="segment-analysis-filters">
          <div
            className={
              filtersEdit ? 'filter-selection-active' : 'filter-selection'
            }
            onClick={() => {
              setFiltersEdit(!filtersEdit);
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.FilterIcon}
              colors={{
                fill: '#6A6A6A',
              }}
              height={20}
              width={20}
            />
            <div
              className="filter-selection-heading seller-font-size-regular"
              style={theme.fontConfig.regular}
            >
              Filter
            </div>
          </div>

          {/* <div className="segment-analysis-metric-container">
            <div
              className={`${
                metric === Metric.VALUE
                  ? 'segment-analysis-metric-button-active'
                  : 'segment-analysis-metric-button'
              } border-left`}
              onClick={() => {
                setMetric(Metric.VALUE);
              }}
            >
              <div
                className="segment-analysis-metric-button-text"
                style={theme.fontConfig.regular}
              >
                Value
              </div>
            </div>
            <div
              className={`${
                metric === Metric.VOLUME
                  ? 'segment-analysis-metric-button-active'
                  : 'segment-analysis-metric-button'
              } border-right`}
              onClick={() => {
                setMetric(Metric.VOLUME);
              }}
            >
              <div
                className="segment-analysis-metric-button-text"
                style={theme.fontConfig.regular}
              >
                Volume
              </div>
            </div>
          </div> */}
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
          isFilterOptionsLoading={isFilterOptionsLoading}
        />
      )}
      <div className="segment-analysis-content">
        {segmentAnalysisData?.map((data, index) => (
          <MemoizedSegmentAnalysisCard
            {...data}
            fetchSegmentAnalysis={fetchSegmentAnalysis}
            chartIndex={index}
            selectedDate={selectedDate}
            appliedFiltersData={appliedFiltersData}
            metric={metric}
            compare={compare}
            setDefaultDrillDown={setDefaultDrillDown}
          />
        ))}
      </div>
    </div>
  );
};
