import {
  DashboardAppliedFilter,
  SegmentAnalysisEnum,
  SegmentAnalysisResponse,
  SegmentDimension,
} from '@zonofi/seller-rtk-store';
import React, { useContext, useState } from 'react';
import { useSegmentAnalysisCard } from './hooks/useSegmentAnalysisCard';
import { PieChart, Pie, Cell } from 'recharts';
import './SegmentAnalysisCard.scss';
import { ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { HorizantalBarGraph } from '../HorizantalBarGraph/HorizantalBarGraph';

interface SegmentAnalysisCardProps {
  appliedFiltersData: DashboardAppliedFilter[];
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
  metric: any;
}

export const SegmentAnalysisCard: React.FC<SegmentAnalysisCardProps> = ({
  appliedFiltersData,
  segmentDimention,
  fetchSegmentAnalysis,
  data,
  isLoading,
  isError,
  chartIndex,
  selectedDate,
  metric,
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
  }, [selectedDate, metric, appliedFiltersData]);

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
  const [parentSegementColor, setParentSegementColor] = useState<string>('');

  const generateShade = (color: string, index: number) => {
    const shadeFactor = (index + 1) * 0.2; // Adjust brightness
    return shadeColor(color, shadeFactor);
  };

  const shadeColor = (color: string, percent: number) => {
    let R = parseInt(color.substring(1, 3), 16);
    let G = parseInt(color.substring(3, 5), 16);
    let B = parseInt(color.substring(5, 7), 16);

    R = Math.min(255, Math.floor(R * (1 + percent)));
    G = Math.min(255, Math.floor(G * (1 + percent)));
    B = Math.min(255, Math.floor(B * (1 + percent)));

    return `rgb(${R}, ${G}, ${B})`;
  };

  const generateColors = (color: string) => {
    const colors = [];
    for (let i = 0; i < 10; i++) {
      colors.push(generateShade(color, i));
    }

    return colors;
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
          textAnchor={textAnchor}
          cursor={'pointer'}
          className="seller-font-size-small"
        >
          {name?.length > 14
            ? `${name?.slice(0, 10)}... (${percentage}%)`
            : `${name} (${percentage}%)`}
        </text>
      </g>
    );
  };

  const renderCustomLabel = (props) => {
    const RADIAN = Math.PI / 180;
    const {
      cx,
      cy,
      midAngle,
      innerRadius,
      outerRadius,
      fill,
      percent,
      name,
      index,
    } = props;
    const offsetLabel = 6 * index;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const radius = innerRadius + (outerRadius - innerRadius);
    const sx = cx + (radius + 10) * cos;
    const sy = cy + (radius + 10) * sin;
    const mx = cx + (radius + 30 + offsetLabel) * cos;
    const my = cy + (radius + 30 + offsetLabel) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 12;
    const ey = my - (sin >= 0 ? -1 : 1) * 2;
    const textAnchor = cos >= 0 ? 'start' : 'end';

    const maxTextLength = 15;
    const displayText =
      name?.length > maxTextLength
        ? `${name?.substring(0, maxTextLength)}...`
        : name;

    return (
      <g>
        <path
          d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`}
          stroke={fill}
          fill="none"
        />
        <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 5}
          y={ey + (sin >= 0 ? 1 : -1) * 5}
          textAnchor={textAnchor}
          fill={fill}
          className="primary-font-regular"
          fontSize={13}
          width={50}
        >
          {`${displayText} ${(percent * 100).toFixed(2)}%`}
        </text>
      </g>
    );
  };

  // const renderCustomLabel = ({
  //   cx,
  //   cy,
  //   midAngle,
  //   outerRadius,
  //   percent,
  //   name,
  //   fontSize,
  //   index,
  // }) => {
  //   const RADIAN = Math.PI / 180;
  //   const sin = Math.sin(RADIAN * midAngle);
  //   const cos = Math.cos(RADIAN * midAngle);
  //   const startX = cx + outerRadius * cos;
  //   const startY = cy + outerRadius * -sin;
  //   const middleY = cy + (outerRadius + 50 * Math.abs(sin)) * -sin;
  //   let endX = startX + (cos >= 0 ? 1 : -1) * 90;
  //   let textAnchor = cos >= 0 ? 'start' : 'end';
  //   const mirrorNeeded =
  //     midAngle > -270 && midAngle < -210 && percent < 0.04 && index % 2 === 1;
  //   if (mirrorNeeded) {
  //     endX = startX + outerRadius * -cos * 2 + 100;
  //     textAnchor = 'start';
  //   }

  //   return (
  //     <g>
  //       <path
  //         d={`M${startX},${startY}L${startX},${middleY}L${endX},${middleY}`}
  //         fill="none"
  //         stroke="#000"
  //         strokeWidth={3}
  //       />
  //       <text
  //         x={endX}
  //         y={middleY}
  //         textAnchor={textAnchor}
  //         fontSize={fontSize}
  //       >{`${name || ''} ${(percent * 100).toFixed(2)}%`}</text>
  //     </g>
  //   );
  // };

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
  const isPieChart =
    pieChartData?.length > 0
      ? pieChartData
      : [
          { id: 1, name: 'Category 1', value: 10 },
          { id: 2, name: 'Category 2', value: 20 },
          { id: 3, name: 'Category 3', value: 30 },
          { id: 4, name: 'Category 4', value: 40 },
          { id: 5, name: 'Category 5', value: 50 },
        ];

  return (
    <div className="segment-analysis-card-root">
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
        height={450}
        className={drilldown ? 'custom-recharts-wrapper' : ''}
      >
        {/* <Tooltip content={<CustomTooltip />} /> */}
        <Pie
          data={pieChartData?.length > 0 ? pieChartData : isPieChart ?? []}
          dataKey="value"
          minAngle={10}
          startAngle={90}
          endAngle={-270}
          innerRadius={50}
          outerRadius={100}
          fill="#151515"
          label={
            pieChartData?.length > 0
              ? (props) => renderCustomLabel(props)
              : undefined
          }
        >
          {(pieChartData?.length > 0 ? pieChartData : isPieChart)?.map(
            (entry, index) => (
              <Cell
                key={`cell-${index}`}
                stroke="none"
                cursor={'pointer'}
                fill={
                  drilldown
                    ? generateColors(parentSegementColor)[index % colors.length]
                    : colors[index % colors.length]
                }
                onClick={
                  pieChartData?.length > 0
                    ? () => {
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

                          setParentSegementColor(colors[index % colors.length]);
                        }
                      }
                    : undefined // No action if not clickable
                }
              />
            )
          )}
        </Pie>

        {drilldown && (
          <Pie
            data={[selectedDrilldownObj]}
            dataKey="value"
            cx="50%"
            cy="50%"
            minAngle={10}
            innerRadius={28}
            startAngle={90}
            endAngle={-270}
            outerRadius={45}
            label={(props) => null}
          >
            {[selectedDrilldownObj].map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                stroke="none"
                fill={generateColors(parentSegementColor)[index]}
              />
            ))}
          </Pie>
        )}
      </PieChart>
      {pieChartData?.length <= 0 && (
        <div
          style={{
            textAlign: 'center',
            marginTop: -64,
          }}
        >
          <p
            style={{
              ...theme.fontConfig.regular,
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            No Data Found
          </p>
          <p
            style={{
              ...theme.fontConfig.regular,
              fontSize: 16,
              fontWeight: 400,
            }}
          >
            You don’t have any data at the moment
          </p>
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
      <HorizantalBarGraph data={pieChartData} />
    </div>
  );
};
