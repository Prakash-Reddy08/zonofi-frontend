import {
  DashboardAppliedFilter,
  SegmentAnalysisEnum,
  SegmentAnalysisResponse,
  SegmentDimension,
} from '@zonofi/seller-rtk-store';
import React, { useContext, useEffect } from 'react';
import { useSegmentAnalysisCard } from './hooks/useSegmentAnalysisCard';
import './SegmentAnalysisCard.scss';
import {
  ChartSkeleton,
  EmptyViewNew,
  SHARED_PNGS,
  ThemeContext,
} from '@zonofi/shared';
import { HorizantalBarGraph } from '../HorizantalBarGraph/HorizantalBarGraph';
import ReactECharts from 'echarts-for-react';
import { HorizontalBarGraph } from '../HorizantalBarGraph/HorizontalBarGraph1';

interface SegmentAnalysisCardProps {
  appliedFiltersData: DashboardAppliedFilter[];
  segmentDimention: SegmentDimension;
  data: SegmentAnalysisResponse[];
  initialData?: SegmentAnalysisResponse[];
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
  initialData,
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
    initialData,
  });

  useEffect(() => {
    setDrillDown(false);
    setDefaultDrillDown?.(false);
    drilldownRef.current = false;
  }, [selectedDate, compare, metric, appliedFiltersData]);

  if (isLoading) {
    return (
      <div className="segment-analysis-skeleton-loading">
        <ChartSkeleton />
      </div>
    );
  }

  const renderEmptyView = () => {
    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        return (
          <div className="segment-analysis-card-empty">
            <span className="segment-analysis-card-empty-heading primary-font-semibold">
              Product Dimensions
            </span>
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoProductDimensions}
              heading="No Product Dimensions"
              text="View product-wise sales performance once order and catalog data is available. Analyze trends by SKU, category, or pack size"
              textContainerStyles={{
                width: '300px',
              }}
            />
          </div>
        );
      case SegmentDimension.STATE:
        return (
          <div className="segment-analysis-card-empty">
            <span className="segment-analysis-card-empty-heading primary-font-semibold">
              Location Dimensions
            </span>
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoLocationDimensions}
              heading="No Location Dimensions"
              text="Track business performance by region once customer and order data are mapped to locations. Helps identify high-performing states or districts"
              textContainerStyles={{
                width: '300px',
              }}
            />
          </div>
        );
      case SegmentDimension.CUSTOMER:
        return (
          <div className="segment-analysis-card-empty">
            <span className="segment-analysis-card-empty-heading primary-font-semibold">
              Channel Dimensions
            </span>
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoChannelDimensions}
              heading="No Channel Dimensions"
              text="Understand which channels—like General Trade, Modern Trade, or Online—drive the most revenue. Insights appear once transactional data is available"
              textContainerStyles={{
                width: '300px',
              }}
            />
          </div>
        );
    }
  };

  return (
    <div className="segment-analysis-card-root">
      {pieChartData?.length > 0 && (
        <div
          className="segment-analysis-card-header-container"
          style={{ minHeight: '41px' }}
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
              <span className="sub-header-span">
                {selectedDrilldownObj?.name}
              </span>
              {subHeaderText}
            </div>
          )}
        </div>
      )}

      {pieChartData?.length > 0 && (
        <ReactECharts
          option={chartOptions}
          className="segment-analysis-card-pie-chart"
          onEvents={{
            click: handlePieChartClick,
          }}
        />
      )}
      {pieChartData?.length <= 0 && renderEmptyView()}
      {/* <HorizantalBarGraph data={pieChartData} /> */}
      {compare && <HorizontalBarGraph data={pieChartData} />}
    </div>
  );
};
