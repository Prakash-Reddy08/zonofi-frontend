import {
  SegmentAnalysisEnum,
  SegmentAnalysisResponse,
  SegmentDimension,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { useSegmentAnalysisCard } from './hooks/useSegmentAnalysisCard';
import { PieChart, Pie, Cell, Tooltip } from 'recharts';
import './SegmentAnalysisCard.scss';
import { ChartSkeleton, ThemeContext } from '@zonofi/shared';

interface SegmentAnalysisCardProps {
  segmentDimention: SegmentDimension;
  data: SegmentAnalysisResponse[];
  isLoading: boolean;
  isError: boolean;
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
}

export const SegmentAnalysisCard: React.FC<SegmentAnalysisCardProps> = ({
  segmentDimention,
  fetchSegmentAnalysis,
  data,
  isLoading,
  isError,
  chartIndex,
  selectedDate,
}) => {
  const { theme } = useContext(ThemeContext);
  const {
    pieChartData,
    hoveredLabel,
    setHoveredLabel,
    colors,
    setDrillDown,
    drilldown,
    headerText,
    subHeaderText,
    selectedDrilldownObj,
    setselectedDrilldownObj,
    getDrillDownProps,
  } = useSegmentAnalysisCard({
    segmentData: data,
    segmentDimention,
  });
  React.useEffect(() => {
    setDrillDown(false);
  }, [selectedDate]);

  const CustomTooltip = (props) => {
    const { active, payload } = props;
    if (active && payload && payload?.length) {
      const { name } = payload[0].payload;
      return (
        <div
          className="rechart-tool-tip"
          style={{ ...theme.fontConfig.regular, position: 'static' }}
        >
          {name}
        </div>
      );
    }
    return null;
  };

  const renderLabel = (
    { x, y, name, percent, cx, cy },
    chartOffsetX,
    chartOffsetY
  ) => {
    const percentage = (percent * 100).toFixed(2);
    const textAnchor = x > cx ? 'start' : 'end';
    const dx = x > cx ? 10 : -10;

    return (
      <g
        transform={`translate(${x + dx}, ${y})`}
        // onMouseEnter={() =>
        //   setHoveredLabel({
        //     show: true,
        //     name,
        //     x: x + dx,
        //     y,
        //     chartOffsetX,
        //     chartOffsetY,
        //   })
        // }
        // onMouseLeave={() =>
        //   setHoveredLabel({
        //     show: false,
        //     name: '',
        //     x: 0,
        //     y: 0,
        //     chartOffsetX: 0,
        //     chartOffsetY: 0,
        //   })
        // }
      >
        <text
          fill="#151515"
          fontFamily="Segoe-UI"
          fontSize={10}
          textAnchor={textAnchor}
          cursor={'pointer'}
        >
          {name?.length > 14
            ? `${name?.slice(0, 10)}... (${percentage}%)`
            : `${name} (${percentage}%)`}
        </text>
      </g>
    );
  };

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

  if (isLoading) {
    return (
      <div className="segment-analysis-skeleton-loading">
        <ChartSkeleton />
      </div>
    );
  }

  return (
    <div className="segment-analysis-card-root">
      <div
        className="segment-analysis-card-header"
        style={theme.fontConfig.semiBold}
      >
        {headerText}
      </div>
      {drilldown && (
        <div
          className="segment-analysis-card-sub-header"
          style={theme.fontConfig.semiBold}
          onClick={() => {
            setDrillDown(false);
            fetchSegmentAnalysis(segmentDimention, getDrillDownProps()[1]);
          }}
        >
          <span className="sub-header-span">{selectedDrilldownObj?.name}</span>
          {subHeaderText}
        </div>
      )}

      <PieChart
        width={400}
        height={400}
        className={drilldown ? 'custom-recharts-wrapper' : ''}
      >
        {/* <Tooltip content={<CustomTooltip />} /> */}
        <Pie
          data={pieChartData ?? []}
          dataKey="value"
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={90}
          fill="#151515"
          label={(props) => renderLabel(props, chartOffsetX, chartOffsetY)}
        >
          {pieChartData?.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              stroke="none"
              cursor={'pointer'}
              fill={colors[index % colors.length]}
              onClick={() => {
                if (!drilldown) {
                  fetchSegmentAnalysis(
                    segmentDimention,
                    getDrillDownProps()[0],
                    {
                      type: getDrillDownProps()[1],
                      id: entry.id,
                    }
                  );
                  setselectedDrilldownObj(entry);
                  setDrillDown(true);
                }
              }}
            />
          ))}
        </Pie>
        {drilldown && (
          <Pie
            data={[selectedDrilldownObj]}
            dataKey="value"
            cx="50%"
            cy="50%"
            innerRadius={28}
            outerRadius={45}
            fill="#151515"
            label={(props) => null}
          >
            {[selectedDrilldownObj].map((entry, index) => (
              <Cell key={`cell-${index}`} stroke="none" fill={'#f3af3d'} />
            ))}
          </Pie>
        )}
      </PieChart>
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
    </div>
  );
};
