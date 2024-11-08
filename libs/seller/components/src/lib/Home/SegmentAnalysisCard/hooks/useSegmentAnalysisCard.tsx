import React, { useContext } from 'react';
import { SegmentAnalysisResponse } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

interface SegmentAnalysisCardHookProps {
  segmentData: SegmentAnalysisResponse;
}

export const useSegmentAnalysisCard = ({
  segmentData,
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
  const data = segmentData?.data?.map((item) => {
    return {
      id: item?.id,
      name: item?.name,
      value: item?.currPercent ? Number(item?.currPercent) : 0,
    };
  });
  const mainColors = Object.keys(theme.pieChartColorVarients)?.map(
    (x) => theme.pieChartColorVarients[x]
  );
  const drillDownColors =  Object.keys(theme.pieChartColorVarients)?.map(
    (x) => theme.pieChartDrillDownColorVarients[x]
  );
  return {
    pieChartData: data,
    hoveredLabel,
    setHoveredLabel,
    mainColors,
    drillDownColors
  };
};
