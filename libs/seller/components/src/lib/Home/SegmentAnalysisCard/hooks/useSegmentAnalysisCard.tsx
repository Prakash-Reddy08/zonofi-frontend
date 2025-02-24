import React, { useContext } from 'react';
import {
  SegmentAnalysisResponse,
  SegmentDimension,
  SegmentAnalysisEnum,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

interface SegmentAnalysisCardHookProps {
  segmentData: SegmentAnalysisResponse[];
  segmentDimention: SegmentDimension;
}

export const useSegmentAnalysisCard = ({
  segmentData,
  segmentDimention,
}: SegmentAnalysisCardHookProps) => {
  const { theme } = useContext(ThemeContext);
  const [hoveredLabel, setHoveredLabel] = React.useState({
    show: false,
    name: '',
    x: 0,
    y: 0,
    chartOffsetX: 0,
    chartOffsetY: 0,
  });
  const [drilldown, setDrillDown] = React.useState(false);
  const [selectedDrilldownObj, setselectedDrilldownObj] = React.useState<{
    id: string;
    name: string;
    value: number;
  }>();
  const data = segmentData?.map((item) => {
    return {
      id: item?.id,
      name: item?.name,
      value: item?.currPercent ? Number(item?.currPercent) : 0,
      valueIncrease:
        item?.percentInc && item?.percentInc !== 'NaN'
          ? Number(item?.percentInc)
          : 0,
    };
  });
  const mainColors = Object.keys(theme.pieChartColorVarients)?.map(
    (x) => theme.pieChartColorVarients[x]
  );
  const drillDownColors = Object.keys(
    theme.pieChartDrillDownColorVarients
  )?.map((x) => theme.pieChartDrillDownColorVarients[x]);

  const colors = drilldown ? drillDownColors : mainColors;

  const renderHeaderText = () => {
    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        return drilldown ? 'Product Dimensions' : 'Category Dimensions';
      case SegmentDimension.STATE:
        return drilldown ? 'District Dimensions' : 'Location Dimensions';
      case SegmentDimension.CUSTOMER:
        return drilldown ? 'Category Dimensions' : 'Customer Dimensions';
      default:
        return '';
    }
  };

  const renderSubHeaderText = () => {
    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        return ' / Products';
      case SegmentDimension.STATE:
        return ' / Districts';
      case SegmentDimension.CUSTOMER:
        return ' / Category';
      default:
        return '';
    }
  };

  const getDrillDownProps = () => {
    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        return [SegmentAnalysisEnum.PRODUCT, SegmentAnalysisEnum.CATEGORY];
      case SegmentDimension.STATE:
        return [SegmentAnalysisEnum.DISTRICT, SegmentAnalysisEnum.STATE];
      case SegmentDimension.CUSTOMER:
        return [SegmentAnalysisEnum.CATEGORY, SegmentAnalysisEnum.CUSTOMER];
      default:
        return [];
    }
  };

  return {
    pieChartData: data,
    hoveredLabel,
    setHoveredLabel,
    colors,
    setDrillDown,
    drilldown,
    headerText: renderHeaderText(),
    subHeaderText: renderSubHeaderText(),
    selectedDrilldownObj,
    setselectedDrilldownObj,
    getDrillDownProps,
  };
};
