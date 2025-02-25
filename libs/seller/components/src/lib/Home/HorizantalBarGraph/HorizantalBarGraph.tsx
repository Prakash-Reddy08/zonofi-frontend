import { ZoButton } from '@zonofi/zo-components';
import React, { useEffect } from 'react';
import {
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  Cell,
  LabelList,
  ReferenceLine,
} from 'recharts';

interface HorizantalBarGraphProps {
  data: {
    id: string;
    name: string;
    value: number;
    valueIncrease: number;
  }[];
  showAll: boolean;
  viewMore: boolean;
  setShowAll: React.Dispatch<React.SetStateAction<boolean>>;
}

export const HorizantalBarGraph: React.FC<HorizantalBarGraphProps> = ({
  data = [],
  showAll,
  viewMore,
  setShowAll,
}) => {
  const chartHeight = data.length * 35;
  useEffect(() => {
    console.log('data: ', data);
  }, [data]);

  const chartWidth = 400;

  const renderCustomLabel = (props: any) => {
    const { x, y, width, index } = props;
    const entry = data[index];
    const textPadding = 50;

    const labelX =
      entry.valueIncrease >= 0 ? x + width - textPadding : x - textPadding;
    const textAlign = entry.valueIncrease >= 0 ? 'start' : 'end';
    return (
      <text
        x={labelX}
        y={y + 15}
        fill="#000"
        fontSize={13}
        textAnchor={textAlign}
        className="primary-font-regular"
      >
        {`${entry.name}, ${entry.valueIncrease}%`}
      </text>
    );
  };

  const CustomTooltip: React.FC<{ active?: boolean; payload?: any[] }> = ({
    active,
    payload,
  }) => {
    if (active && payload && payload.length) {
      return (
        <div
          className="custom-tooltip primary-font-regular"
          style={customTooltipStyles}
        >
          <p>{`${payload[0].payload.name}: ${payload[0].value}%`}</p>
        </div>
      );
    }
    return null;
  };

  const customTooltipStyles: React.CSSProperties = {
    backgroundColor: '#fff',
    padding: '10px',
    borderRadius: '4px',
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
  };

  return (
    <>
      <BarChart
        layout="vertical"
        width={chartWidth}
        height={chartHeight}
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <XAxis type="number" domain={[-100, 100]} hide />
        <YAxis type="category" dataKey="name" hide />
        <ReferenceLine x={0} stroke="#000" />
        {/* <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} /> */}
        <Bar dataKey="valueIncrease" barSize={15} radius={[0, 4, 4, 0]}>
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.valueIncrease >= 0 ? '#2ABB7F' : '#DD360C'}
            />
          ))}
          <LabelList
            dataKey="name"
            position="right"
            fill="#000"
            fontSize={13}
            className="primary-font-regular"
            content={(props) => {
              const { y, index } = props;
              const entry = data[index];
              let labelX = ((entry.valueIncrease + 100) / 200) * 400;

              if (entry.valueIncrease < 0) {
                labelX -= 125;
              }

              return (
                <text
                  x={labelX} // Adjust position if needed
                  y={Number(y) + 15} // Adjust position if needed
                  fill="#000"
                  fontSize={13}
                  className="primary-font-regular"
                >
                  {`${entry.name} ${entry.valueIncrease}%`}
                </text>
              );
            }}
          />
        </Bar>
      </BarChart>
      {viewMore && (
        <ZoButton
          label={showAll ? 'Show Less' : 'Show All'}
          onClick={() => setShowAll(!showAll)}
          className="show-all-button"
          size="extraSmall"
        />
      )}
    </>
  );
};
