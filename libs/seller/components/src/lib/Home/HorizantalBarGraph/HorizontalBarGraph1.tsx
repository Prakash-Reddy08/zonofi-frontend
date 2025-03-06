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

  // Find the absolute max for symmetric range, defaulting to 1 if data is empty
  const minVal = isEmpty ? 0 : Math.min(...data.map((i) => i.valueIncrease));
  const maxVal = isEmpty ? 0 : Math.max(...data.map((i) => i.valueIncrease));
  const areAllZero = data?.every((item) => item?.valueIncrease === 0);
  const symmetricRange =
    isEmpty || areAllZero ? 1 : Math.max(Math.abs(minVal), Math.abs(maxVal));
  const chartOptions: EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
      formatter: (params: any) => {
        const data = params[0]; // Get the first series data point
        return `${data.name}: ${data.value}%`; // Format tooltip with percentage
      },
    },
    grid: {
      top: 20,
      bottom: 20,
    },
    xAxis: {
      type: 'value',
      position: 'top',
      splitLine: {
        lineStyle: {
          type: 'solid',
        },
      },
      min: -symmetricRange,
      max: symmetricRange,
    },
    yAxis: {
      type: 'category',
      axisLine: {
        show: true,
        lineStyle: {
          color: '#000',
          width: 2,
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
        barWidth: 12,
        label: {
          show: !isEmpty,
          formatter: ({ name, value }) => {
            return `${name} (${value}%)`;
          },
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
          : data?.map((i) => ({
              value: i?.valueIncrease,
              label: {
                position: 'insideBottom',
                distance: -20,
                align: i?.valueIncrease > 0 ? 'left' : 'right',
                verticalAlign: 'bottom',
                color: '#000',
                padding: [0, 3, 0, 3],
              },
              itemStyle: {
                color: i?.valueIncrease >= 0 ? '#2ABB7F' : '#DD360C',
                barBorderRadius:
                  i?.valueIncrease >= 0 ? [0, 10, 10, 0] : [10, 0, 0, 10], // Round only the ending edges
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
