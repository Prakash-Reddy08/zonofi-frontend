import {
  DashboardAppliedFilter,
  SegmentAnalysisEnum,
  SegmentAnalysisRequest,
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
import { AppliedDrilldownDataByLevel } from '../SegmentAnalysis/hooks/useSegmentAnalysis';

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
  appliedDrilldownDataByLevel?: AppliedDrilldownDataByLevel;
  transactionType: SegmentAnalysisRequest['transactionType'];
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
  appliedDrilldownDataByLevel,
  transactionType,
}) => {
  const { theme } = useContext(ThemeContext);
  const {
    pieChartData,
    hoveredLabel,
    setDrillDownLevel,
    drilldownLevel,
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
    appliedDrilldownDataByLevel,
    transactionType,
  });

  useEffect(() => {
    setDrillDownLevel(0);
    setDefaultDrillDown?.(false);
    drilldownRef.current = 0;
  }, [selectedDate, compare, metric, appliedFiltersData, transactionType]);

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
              Customer Dimensions
            </span>
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoChannelDimensions}
              heading="No Customer Dimensions"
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
      {pieChartData?.length === 0 && drilldownLevel === 0 ? null : (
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
          {drilldownLevel > 0 && (
            <div
              className="segment-analysis-card-sub-header seller-font-size-medium"
              style={theme.fontConfig.semiBold}
              onClick={() => {
                updateChartToDefaultData();
              }}
            >
              <span className="sub-header-span">
                {selectedDrilldownObj?.[drilldownLevel]?.name}
              </span>
              {subHeaderText}
            </div>
          )}
        </div>
      )}

      {pieChartData?.length <= 0 && drilldownLevel === 0 ? (
        renderEmptyView()
      ) : (
        <ReactECharts
          option={chartOptions}
          className="segment-analysis-card-pie-chart"
          onEvents={{
            click: handlePieChartClick,
          }}
        />
      )}
      {/* <HorizantalBarGraph data={pieChartData} /> */}
      {compare && <HorizontalBarGraph data={pieChartData} />}
    </div>
  );
};
