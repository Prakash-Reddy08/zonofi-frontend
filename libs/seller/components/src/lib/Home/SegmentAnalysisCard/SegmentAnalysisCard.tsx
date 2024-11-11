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
  data: SegmentAnalysisResponse;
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
}

export const SegmentAnalysisCard: React.FC<SegmentAnalysisCardProps> = ({
  segmentDimention,
  fetchSegmentAnalysis,
  data,
  isLoading,
  isError,
  chartIndex,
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
  } = useSegmentAnalysisCard({
    segmentData: data,
    segmentDimention,
  });

  const dummyData = [
    { name: 'Other', value: 4, id: '1' },
    { name: 'Oral Care', value: 18, id: '2' },
    { name: 'Hair Care', value: 14, id: '3' },
    { name: 'Ethical', value: 8, id: '4' },
    { name: 'Health Supplement', value: 6, id: '5' },
    { name: 'Food', value: 12, id: '6' },
    { name: 'Digestives', value: 13, id: '7' },
    { name: 'Skin Care', value: 10, id: '8' },
    { name: 'Home Care', value: 7, id: '9' },
    { name: 'Cold & Cough', value: 6, id: '10' },
  ];

  const drillDownDummyData = [
    { name: 'BHIWAPURI MIRCHI POWDER', value: 4, id: '1' },
    { name: 'SHAHI CHEF HALDI POWDER', value: 18, id: '2' },
    { name: 'Mutton Masala', value: 14, id: '3' },
    { name: 'Mirchi Powder', value: 8, id: '4' },
    { name: 'Delux Haldi Powder 12g', value: 6, id: '5' },
    { name: 'Dhaniya Powder 15g', value: 12, id: '6' },
    { name: 'Methi Patta 100g', value: 13, id: '7' },
    { name: 'Sufalam Mirchi Powder 5KG', value: 10, id: '8' },
    { name: 'Waigaon Haldi Powder 100g', value: 7, id: '9' },
    { name: 'Varhadi Meat Masala (BOX)', value: 6, id: '10' },
  ];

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
    const percentage = (percent * 100).toFixed(0);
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
          {name.length > 14
            ? `${name.slice(0, 10)}... (${percentage}%)`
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

  const chartData = drilldown ? drillDownDummyData : dummyData;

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
          onClick={() => setDrillDown(false)}
        >
          <span className="sub-header-span">Digestives</span>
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
          data={drillDownDummyData}
          dataKey="value"
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={90}
          fill="#151515"
          label={(props) => renderLabel(props, chartOffsetX, chartOffsetY)}
        >
          {drillDownDummyData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              stroke="none"
              cursor={'pointer'}
              fill={colors[index % colors.length]}
              onClick={() => {
                if (!drilldown) {
                  fetchSegmentAnalysis(
                    SegmentDimension.CATEGORY,
                    SegmentAnalysisEnum.PRODUCT,
                    {
                      type: SegmentAnalysisEnum.CATEGORY,
                      id: entry.id,
                    }
                  );
                  setDrillDown(true);
                }
              }}
            />
          ))}
        </Pie>
        {drilldown && (
          <Pie
            data={[chartData[chartData?.length - 1]]}
            dataKey="value"
            cx="50%"
            cy="50%"
            innerRadius={28}
            outerRadius={45}
            fill="#151515"
            label={(props) => null}
          >
            {[chartData[chartData?.length - 1]].map((entry, index) => (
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
            {hoveredLabel.name}
          </div>
        )}
    </div>
  );
};
