import React from 'react';
import type { EChartsOption } from 'echarts';

const data = {
  week: [
    {
      name: 'Week1',
      startDate: '2025-06-01',
      endDate: '2025-06-07',
      totalSales: '1500000',
      meetingsPlanned: '500',
      meetingsAchieved: '420',
      totalFieldSales: '1200000',
      totalInvoiceValue: '1000000',
    },
    {
      name: 'Week2',
      startDate: '2025-06-08',
      endDate: '2025-06-14',
      totalSales: '2500000',
      meetingsPlanned: '600',
      meetingsAchieved: '480',
      totalFieldSales: '2200000',
      totalInvoiceValue: '1900000',
    },
    {
      name: 'Week3',
      startDate: '2025-06-15',
      endDate: '2025-06-21',
      totalSales: '2900000',
      meetingsPlanned: '450',
      meetingsAchieved: '300',
      totalFieldSales: '200000',
      totalInvoiceValue: '200000',
    },
    {
      name: 'Week4',
      startDate: '2025-06-22',
      endDate: '2025-06-28',
      totalSales: '3000000',
      meetingsPlanned: '250',
      meetingsAchieved: '330',
      totalFieldSales: '400000',
      totalInvoiceValue: '400000',
    },
    {
      name: 'Week5',
      startDate: '2025-06-22',
      endDate: '2025-06-28',
      totalSales: '5000000',
      meetingsPlanned: '50',
      meetingsAchieved: '30',
      totalFieldSales: '700000',
      totalInvoiceValue: '100000',
    },
  ],
};

export const useWeeklySalesTrends = () => {
  const weeks = data.week.map((w) => w.name);

  const toLakhs = (value: string) =>
    Math.round(((parseFloat(value) || 0) / 100000) * 10) / 10;
  const hasValidData = Array.isArray(data.week) && data.week.length > 0;

  const option: EChartsOption = {
    graphic: !hasValidData
      ? {
          type: 'text',
          left: 'center',
          top: 'middle',
          style: {
            text: 'No Data Found',
            fontSize: 20,
            fontWeight: 'bold',
            fill: '#999',
          },
        }
      : undefined,
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#fff',
      borderColor: '#ddd',
      borderWidth: 1,
      borderRadius: 8,
      padding: 0,
      textStyle: {
        color: '#333',
        fontSize: 14,
      },
      formatter: function (params: any) {
        if (!params || params.length === 0) return '';

        const dataIndex = params[0].dataIndex;
        const weekData = data.week[dataIndex];

        if (!weekData) return '';

        const location = 'Gachibowli';
        const safe = (val: string | undefined) =>
          val && val !== '' ? val : '--';

        return `
        <div style="display: flex; justify-content:space-between; align-items:center; background-color:#F5F5F5; padding:8px 16px" class="primary-font-semibold">
          <div style="font-weight: 600; font-size: 14px; color: #000;">
            ${location}
          </div>
          <div style="font-size: 10px; color: #000; border-radius:2px; background-color:#CCEFE0; padding: 0 4px;" class="primary-font-regular">
            ${safe(weekData.name).toUpperCase()}
          </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; padding:16px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 8px; height: 8px; background-color: #F9C543; border-radius: 50%;"></div>
              <span style="color: #000; font-size: 14px;">Meetings Planned - <span style="font-weight: 600;">${safe(
                weekData.meetingsPlanned
              )}</span></span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 0; height: 0; border-left: 4px solid transparent; border-right: 4px solid transparent; border-bottom: 6px solid #2C7BE5;"></div>
              <span style="color: #000; font-size: 14px;">Meetings Achieved - <span style="font-weight: 600;">${safe(
                weekData.meetingsAchieved
              )}</span></span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 8px; height: 8px; background-color: #00B96B; transform: rotate(45deg);"></div>
              <span style="color: #000; font-size: 14px;">Total Sales - <span style="font-weight: 600;">₹${toLakhs(
                safe(weekData.totalSales)
              )} Lakhs</span></span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 8px; height: 8px; background-color: #A0D911; border-radius: 1px;"></div>
              <span style="color: #000; font-size: 14px;">Total Field Sales - <span style="font-weight: 600;">₹${toLakhs(
                safe(weekData.totalFieldSales)
              )} Lakhs</span></span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 8px; height: 8px; background-color: #F95F53; border-radius: 50%;"></div>
              <span style="color: #000; font-size: 14px;">Total Invoice Value - <span style="font-weight: 600;">₹${toLakhs(
                safe(weekData.totalInvoiceValue)
              )} Lakhs</span></span>
            </div>
          </div>
        `;
      },
    },
    legend: {
      data: [
        'Meetings Planned',
        'Meetings Achieved',
        'Total Sales',
        'Total Field Sales',
        'Total Invoice Value',
      ],
      bottom: 0,
      orient: 'horizontal',
      itemWidth: 16,
      itemHeight: 16,
      textStyle: {
        fontSize: 14,
      },
    },
    xAxis: {
      type: 'category',
      data: weeks,
      boundaryGap: false,
      axisLine: { show: true },
      splitLine: {
        show: true,
        lineStyle: {
          color: '#D9D9D9',
        },
      },
    },
    grid: {
      left: '2%',
      right: '2%',
      bottom: '10%',
      containLabel: true,
    },
    yAxis: [
      {
        type: 'value',
        name: 'No. of Meetings',
        min: 0,
        nameLocation: 'middle',
        nameRotate: 90,
        nameTextStyle: {
          fontSize: 14,
          padding: [0, 0, 20, 10],
          fontWeight: 600,
          fontFamily: 'Segoe-UI-VF',
          color: '#000',
        },
        axisLabel: {
          formatter: '{value}',
        },
        // splitLine: { show: false },
      },
      {
        type: 'value',
        name: 'Total Sales (₹ Lakhs)',
        min: 0,
        nameLocation: 'middle',
        nameRotate: 270,
        nameTextStyle: {
          fontSize: 14,
          padding: [0, 10, 20, 0],
          fontWeight: 600,
          color: '#000',
          fontFamily: 'Segoe-UI-VF',
        },
        position: 'right',
        axisLabel: {
          formatter: '{value}L',
        },
        // splitLine: { show: false },
      },
    ],
    series: [
      {
        name: 'Meetings Planned',
        type: 'line',
        data: data.week.map((w) => Number(w.meetingsPlanned)),
        smooth: true,
        lineStyle: {
          type: 'dashed',
          color: '#F9C543',
        },
        itemStyle: {
          color: '#F9C543',
        },
        yAxisIndex: 0,
      },
      {
        name: 'Meetings Achieved',
        type: 'line',
        data: data.week.map((w) => Number(w.meetingsAchieved)),
        smooth: true,
        symbol: 'triangle',
        symbolSize: 8,
        itemStyle: {
          color: '#2C7BE5',
        },
        yAxisIndex: 0,
      },
      {
        name: 'Total Sales',
        type: 'line',
        data: data.week.map((w) => toLakhs(w.totalSales)),
        smooth: true,
        symbol: 'diamond',
        symbolSize: 8,
        itemStyle: {
          color: '#00B96B',
        },
        yAxisIndex: 1,
      },
      {
        name: 'Total Field Sales',
        type: 'line',
        data: data.week.map((w) => toLakhs(w.totalFieldSales)),
        smooth: true,
        symbol: 'square',
        symbolSize: 8,
        itemStyle: {
          color: '#A0D911',
        },
        yAxisIndex: 1,
      },
      {
        name: 'Total Invoice Value',
        type: 'line',
        data: data.week.map((w) => toLakhs(w.totalInvoiceValue)),
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: {
          color: '#F95F53',
        },
        yAxisIndex: 1,
      },
    ],
  };

  return {
    option,
  };
};
