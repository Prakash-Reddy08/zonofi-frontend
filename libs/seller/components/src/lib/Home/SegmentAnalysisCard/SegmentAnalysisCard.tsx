import {
  DashboardAppliedFilter,
  SegmentAnalysisEnum,
  SegmentAnalysisResponse,
  SegmentDimension,
} from '@zonofi/seller-rtk-store';
import React, { useContext, useEffect } from 'react';
import { useSegmentAnalysisCard } from './hooks/useSegmentAnalysisCard';
import './SegmentAnalysisCard.scss';
import { ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { HorizantalBarGraph } from '../HorizantalBarGraph/HorizantalBarGraph';
import ReactECharts from 'echarts-for-react';
import { HorizontalBarGraph } from '../HorizantalBarGraph/HorizontalBarGraph1';

interface SegmentAnalysisCardProps {
  appliedFiltersData: DashboardAppliedFilter[];
  segmentDimention: SegmentDimension;
  data: SegmentAnalysisResponse[];
  isLoading: boolean;
  isError: boolean;
  defaultDrillDown?: boolean;
  fetchSegmentAnalysis: (
    segmentDimention: SegmentDimension,
    type: SegmentAnalysisEnum,
    drilldownBy?: {
      type: SegmentAnalysisEnum;
      id: string;
    }
  ) => void;
  chartIndex: number;
  selectedDate?: any;
  metric: any;
  compare: boolean;
  setDefaultDrillDown?: (value: boolean) => void;
}

export const SegmentAnalysisCard: React.FC<SegmentAnalysisCardProps> = ({
  appliedFiltersData,
  segmentDimention,
  data,
  isLoading,
  chartIndex,
  selectedDate,
  metric,
  defaultDrillDown,
  compare,
  setDefaultDrillDown,
}) => {
  const { theme } = useContext(ThemeContext);
  const {
    pieChartData,
    hoveredLabel,
    setDrillDown,
    drilldown,
    headerText,
    subHeaderText,
    selectedDrilldownObj,
    chartOptions,
    handlePieChartClick,
    updateChartToDefaultData,
    drilldownRef,
  } = useSegmentAnalysisCard({
    segmentData: data,
    segmentDimention,
    selectedDate,
    appliedFiltersData,
    compare,
    metric,
    defaultDrillDown,
  });
  const getPieChartContainerPosition = (index: number) => {
    const container = document.querySelector(
      '.segment-analysis-card-root'
    ) as HTMLElement;
    if (!container) return 0;
    const containerWidth = container.offsetWidth;

    const pieChartWidth = containerWidth * 0.9;
    const margin = 20;

    const chartLeft = (pieChartWidth + margin) * index;
    return chartLeft;
  };

  const chartOffsetX = getPieChartContainerPosition(chartIndex);
  const chartOffsetY = 0;

  useEffect(() => {
    setDrillDown(false);
    setDefaultDrillDown?.(false);
    drilldownRef.current = false;
  }, [selectedDate, metric, appliedFiltersData]);

  if (isLoading) {
    return (
      <div className="segment-analysis-skeleton-loading">
        <ChartSkeleton />
      </div>
    );
  }

  return (
    <div
      className="segment-analysis-card-root"
      style={{ height: '400px' }}
    >
      <div
        className="segment-analysis-card-header-container"
        style={{ height: '60px' }}
      >
        <div
          className="segment-analysis-card-header seller-font-size-sub-heading"
          style={theme.fontConfig.semiBold}
        >
          {headerText}
        </div>
        {drilldown && (
          <div
            className="segment-analysis-card-sub-header seller-font-size-medium"
            style={theme.fontConfig.semiBold}
            onClick={() => {
              drilldownRef.current = false;
              setDrillDown(false);
              updateChartToDefaultData();
            }}
          >
            <span className="sub-header-span">{selectedDrilldownObj?.name}</span>
            {subHeaderText}
          </div>
        )}
      </div>

      <ReactECharts
        option={chartOptions}
        className="segment-analysis-card-pie-chart"
        onEvents={{
          click: handlePieChartClick,
        }}
      />
      {pieChartData?.length <= 0 && (
        <div
          style={{
            textAlign: 'center',
            marginTop: -64,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            No Data Found
          </span>
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: 16,
              fontWeight: 400,
            }}
          >
            You don't have any data at the moment
          </span>
        </div>
      )}
      {hoveredLabel.show &&
        hoveredLabel.chartOffsetX === chartOffsetX &&
        hoveredLabel.chartOffsetY === chartOffsetY && (
          <div
            className="rechart-tool-tip"
            style={{
              ...theme.fontConfig.regular,
              left: hoveredLabel.x + chartOffsetX + 10,
              top: hoveredLabel.y + chartOffsetY + 125,
            }}
          >
            {hoveredLabel?.name}
          </div>
        )}
      {/* <HorizantalBarGraph data={pieChartData} /> */}
      <HorizontalBarGraph data={pieChartData} />
    </div>
  );
};
