import {
  CustomSvg,
  SHARED_SVGS,
  SelectedReportDate,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useRef } from 'react';
import { useSegmentAnalysis } from './hooks/useSegmentAnalysis';
import { Metric } from '@zonofi/seller-rtk-store';
import { SegmentAnalysisCard } from '../SegmentAnalysisCard/SegmentAnalysisCard';
import { DashboardAppliedFilters } from '../DashboardAppliedFilters/DashboardAppliedFilters';
import './SegmentAnalysis.scss';

interface SegmentAnalysisProps {
  selectedDate: SelectedReportDate;
  compare: boolean;
}

export const SegmentAnalysis: React.FC<SegmentAnalysisProps> = ({
  selectedDate,
  compare,
}) => {
  const { theme } = useContext(ThemeContext);
  const segmentAnalysisRef = useRef(null);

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
    filtersOpen,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
  } = useSegmentAnalysis({ selectedDate, compare });
  return (
    <div className="segment-analysis-root">
      <div className="segment-analysis-header">
        <div
          className="segment-analysis-heading"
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
              svg={SHARED_SVGS.FilterNew}
              colors={{
                fill: '#6A6A6A',
              }}
              height={20}
              width={20}
            />
            <div
              className="filter-selection-heading"
              style={theme.fontConfig.regular}
            >
              Filter
            </div>
          </div>

          <div className="segment-analysis-metric-container">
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
          </div>

          <div className="segment-analysis-view-container">
            <div
              className={`${
                comboView
                  ? 'segment-analysis-view-button-active'
                  : 'segment-analysis-view-button'
              } border-left`}
              onClick={() => {
                setComboView(true);
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.ComboView}
                colors={{
                  fill: comboView ? '#fff' : '#555555',
                }}
                height={14}
                width={14}
              />
            </div>
            <div
              className={`${
                !comboView
                  ? 'segment-analysis-view-button-active'
                  : 'segment-analysis-view-button'
              } border-right`}
              onClick={() => {
                setComboView(false);
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.ChartIcon}
                colors={{
                  fill: !comboView ? '#fff' : '#555555',
                }}
                height={14}
                width={14}
              />
            </div>
          </div>
        </div>
      </div>
      {(filtersOpen || filtersEdit) && (
        <DashboardAppliedFilters
          appliedFiltersData={appliedFiltersData}
          fetchDashboardFiltersApi={fetchDashboardFiltersApi}
          dashboardFiltersData={dashboardFiltersData}
          updateDashboardFiltersApi={updateDashboardFiltersApi}
          filtersEdit={filtersEdit}
          setAppliedFiltersData={setAppliedFiltersData}
        />
      )}
      <div className="segment-analysis-content">
        {segmentAnalysisData?.map((data, index) => (
          <SegmentAnalysisCard
            {...data}
            fetchSegmentAnalysis={fetchSegmentAnalysis}
            chartIndex={index}
          />
        ))}
      </div>
    </div>
  );
};
