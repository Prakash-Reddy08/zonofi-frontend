import React from 'react';
import ReactECharts from 'echarts-for-react';
import { EChartsOption } from 'echarts';

interface HorizontalBarGraphProps {
  data: {
    id: string;
    name: string;
    value: number;
    valueIncrease: number;
  }[];
}

export const HorizontalBarGraph: React.FC<HorizontalBarGraphProps> = ({
  data,
}) => {
  data = data?.reverse();
  const isEmpty = !data || data.length === 0;

  const minVal = isEmpty ? 0 : Math.min(...data.map((i) => i.valueIncrease));
  const maxVal = isEmpty ? 1 : Math.max(...data.map((i) => i.valueIncrease));
  //   const areAllZero = data?.every((item) => item?.valueIncrease === 0);
  //   const effectiveMax = areAllZero ? 1 : maxVal;
  const allPositive = data.every((i) => i.valueIncrease >= 0);
  const allNegative = data.every((i) => i.valueIncrease <= 0);
  const allZero = data.every((i) => i.valueIncrease === 0);

  // Calculate padding factor (10% padding)
  const paddingFactor = 0.1;

  let xAxisMin = 0;
  let xAxisMax = 0;

  if (allZero) {
    // Small range for all zeros
    xAxisMin = -0.5;
    xAxisMax = 0.5;
  } else if (allPositive) {
    // Positive values only - start from 0, add padding to max
    xAxisMin = 0;
    xAxisMax = maxVal * (1 + paddingFactor);
  } else if (allNegative) {
    // Negative values only - end at 0, add padding to min
    xAxisMin = minVal * (1 + paddingFactor);
    xAxisMax = 0;
  } else {
    // Mixed values - apply padding to both ends
    const absMax = Math.max(Math.abs(minVal), Math.abs(maxVal));
    xAxisMin = -absMax * (1 + paddingFactor);
    xAxisMax = absMax * (1 + paddingFactor);
  }

  const chartOptions: EChartsOption = {
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        const { name, value } = params;
        return `<b>${name}</b>: ${value}%`;
      },
      borderColor: 'transparent',
      confine: true,
    },
    grid: {
      top: 20,
      bottom: 20,
      // left: '50%',
      // right: 30,
    },
    xAxis: {
      type: 'value',
      position: 'top',
      splitLine: { show: false },
      min: xAxisMin,
      max: xAxisMax,
      axisLabel: { show: false },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'category',
      axisLine: {
        show: true,
        lineStyle: {
          color: '#8C8C8C',
          width: 1,
        },
      },
      axisLabel: { show: false },
      axisTick: { show: false },
      splitLine: { show: false },
      data: isEmpty ? ['No Data'] : data?.map((i) => i.name),
    },
    series: [
      {
        name: 'Cost',
        type: 'bar',
        stack: 'Total',
        barWidth: 4,
        label: {
          show: true,
          position: 'right',
          fontFamily: 'Segoe-UI-VF',
          fontSize: 12,
          formatter: ({ name, value }) =>
            name.length > 16
              ? `${name.slice(0, 16)}… (${value}%)`
              : `${name} (${value}%)`,
        },
        data: isEmpty
          ? [
              {
                value: 0,
                itemStyle: {
                  color: '#D3D3D3',
                  borderRadius: [0, 10, 10, 0],
                },
              },
            ]
          : data.map((i) => ({
              value: i.valueIncrease,
              label: {
                position: 'insideBottom',
                align: i?.valueIncrease > 0 ? 'left' : 'right',
                verticalAlign: 'bottom',
                color: '#000',
                padding: [0, 3, 0, 3],
              },
              itemStyle: {
                color: i.valueIncrease >= 0 ? '#2ABB7F' : '#DD360C',
                barBorderRadius:
                  i.valueIncrease >= 0 ? [0, 10, 10, 0] : [10, 0, 0, 10],
              },
            })),
      },
    ],
  };

  return isEmpty ? (
    <></>
  ) : (
    <div>
      <ReactECharts
        option={chartOptions}
        className="segment-analysis-card-pie-chart"
      />
    </div>
  );
};
