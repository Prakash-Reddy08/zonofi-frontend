import {
  MonthlySalesReportMetrics,
  MonthlySalesReportResponse,
  getWorkspaceId,
  useAppSelector,
  useGetMonthlySalesReportMutation,
  useLazyGetAllGroupsQuery,
  useLazyGetAllSegmentsQuery,
} from '@zonofi/seller-rtk-store';
import { EChartsOption } from 'echarts';
import moment from 'moment';
import React, { useEffect, useState } from 'react';

enum MetricsEnum {
  TOTAL_SALES = 'TOTAL_SALES',
  MEETINGS_PLANED = 'MEETINGS_PLANED',
  MEETINGS_ACHIEVED = 'MEETINGS_ACHIEVED',
  TOTAL_FIELD_SALES = 'TOTAL_FIELD_SALES',
  TOTAL_INVOICE_VALUE = 'TOTAL_INVOICE_VALUE',
}

const colorPalettes = [
  {
    // Green Palette
    main: '#4CAF50',
    children: [
      '#66BB6A',
      '#81C784',
      '#A5D6A7',
      '#C8E6C9',
      '#E8F5E8',
      '#388E3C',
      '#2E7D32',
      '#1B5E20',
      '#43A047',
    ],
  },
  {
    // Blue Palette
    main: '#2196F3',
    children: [
      '#42A5F5',
      '#64B5F6',
      '#90CAF9',
      '#BBDEFB',
      '#E3F2FD',
      '#1976D2',
      '#1565C0',
      '#0D47A1',
      '#1E88E5',
    ],
  },
  {
    // Orange Palette
    main: '#FF9800',
    children: [
      '#FFA726',
      '#FFB74D',
      '#FFCC80',
      '#FFE0B2',
      '#FFF3E0',
      '#F57C00',
      '#EF6C00',
      '#E65100',
      '#FB8C00',
    ],
  },
  {
    // Red Palette
    main: '#F44336',
    children: [
      '#EF5350',
      '#E57373',
      '#EF9A9A',
      '#FFCDD2',
      '#FFEBEE',
      '#D32F2F',
      '#C62828',
      '#B71C1C',
      '#E53935',
    ],
  },
  {
    // Teal Palette
    main: '#009688',
    children: [
      '#26A69A',
      '#4DB6AC',
      '#80CBC4',
      '#B2DFDB',
      '#E0F2F1',
      '#00796B',
      '#00695C',
      '#004D40',
      '#00897B',
    ],
  },
  {
    // Indigo Palette
    main: '#3F51B5',
    children: [
      '#5C6BC0',
      '#7986CB',
      '#9FA8DA',
      '#C5CAE9',
      '#E8EAF6',
      '#303F9F',
      '#283593',
      '#1A237E',
      '#3949AB',
    ],
  },
  {
    // Pink Palette
    main: '#E91E63',
    children: [
      '#EC407A',
      '#F06292',
      '#F48FB1',
      '#F8BBD9',
      '#FCE4EC',
      '#C2185B',
      '#AD1457',
      '#880E4F',
      '#D81B60',
    ],
  },
  {
    // Brown Palette
    main: '#795548',
    children: [
      '#8D6E63',
      '#A1887F',
      '#BCAAA4',
      '#D7CCC8',
      '#EFEBE9',
      '#5D4037',
      '#4E342E',
      '#3E2723',
      '#6D4C41',
    ],
  },
  {
    // Cyan Palette
    main: '#00BCD4',
    children: [
      '#26C6DA',
      '#4DD0E1',
      '#80DEEA',
      '#B2EBF2',
      '#E0F7FA',
      '#0097A7',
      '#00838F',
      '#006064',
      '#00ACC1',
    ],
  },
  {
    // Purple Palette
    main: '#9C27B0',
    children: [
      '#AB47BC',
      '#BA68C8',
      '#CE93D8',
      '#E1BEE7',
      '#F3E5F5',
      '#7B1FA2',
      '#6A1B9A',
      '#4A148C',
      '#8E24AA',
    ],
  },
];

const currentDate = new Date();
const currentYear = currentDate.getFullYear();
const currentMonth = currentDate.getMonth();
export const useMonthlySalesTrends = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [getMonthlySalesReportAPI, getMonthlySalesReportAPIResponse] =
    useGetMonthlySalesReportMutation();
  const [yearAndMonth, setYearAndMonth] = useState<{
    year: number;
    month: number;
  }>({
    year: currentYear,
    month: currentMonth,
  });
  const [getAllRoutes, allRoutesResponse] = useLazyGetAllGroupsQuery();
  const [selectedFolderId, setSelectedFolderId] = useState<string | undefined>(
    undefined
  );
  const [metricChips, setMetricChips] = useState<
    {
      id: MetricsEnum;
      name: string;
      isSelected: boolean;
    }[]
  >([
    {
      id: MetricsEnum.TOTAL_SALES,
      name: 'Total Sales',
      isSelected: true,
    },
    {
      id: MetricsEnum.MEETINGS_PLANED,
      name: 'Meetings Planned',
      isSelected: false,
    },
    {
      id: MetricsEnum.MEETINGS_ACHIEVED,
      name: 'Meetings Achieved',
      isSelected: false,
    },
    {
      id: MetricsEnum.TOTAL_FIELD_SALES,
      name: 'Total Field Sales',
      isSelected: false,
    },
    {
      id: MetricsEnum.TOTAL_INVOICE_VALUE,
      name: 'Total Invoice Value',
      isSelected: false,
    },
  ]);

  const selectedMetric = metricChips.find((chip) => chip.isSelected);

  const getMetricValue = (
    metrics: MonthlySalesReportMetrics,
    metricType: MetricsEnum
  ) => {
    switch (metricType) {
      case MetricsEnum.TOTAL_SALES:
        return {
          value: metrics.totalSalesValue,
          percentInc: metrics.totalSalesPercentInc,
          label: 'Total Sales',
          volumeLabel: 'Total Order',
          volume: metrics.totalSales,
          prevValue: metrics.prevTotalSalesValue,
          prevVolume: metrics.prevTotalSales,
          isLakhs: true,
        };
      case MetricsEnum.MEETINGS_PLANED:
        return {
          value: metrics.meetingsPlanned,
          percentInc: metrics.meetingsPlannedPercentInc,
          label: 'Meetings Planned',
          volumeLabel: 'Meetings Achieved',
          volume: metrics.meetingsAchieved,
          isLakhs: false,
          prevValue: metrics.prevMeetingsPlanned,
          prevVolume: metrics.prevMeetingsAchieved,
        };
      case MetricsEnum.MEETINGS_ACHIEVED:
        return {
          value: metrics.meetingsAchieved,
          percentInc: metrics.meetingsAchievedPercentInc,
          label: 'Meetings Achieved',
          volumeLabel: 'Meetings Planned',
          volume: metrics.meetingsPlanned,
          isLakhs: false,
          prevValue: metrics.prevMeetingsAchieved,
          prevVolume: metrics.prevMeetingsPlanned,
        };
      case MetricsEnum.TOTAL_FIELD_SALES:
        return {
          value: metrics.totalFieldSalesValue,
          percentInc: metrics.totalFieldSalesPercentInc,
          volumeLabel: 'Field Orders',
          volume: metrics.totalFieldSales,
          label: 'Total Field Sales',
          isLakhs: true,
          prevValue: metrics.prevTotalFieldSalesValue,
          prevVolume: metrics.prevTotalFieldSales,
        };
      case MetricsEnum.TOTAL_INVOICE_VALUE:
        return {
          value: metrics.totalInvoiceValue,
          percentInc: metrics.totalInvoiceValuePercentInc,
          label: 'Total Invoice Value',
          volumeLabel: 'Invoice Orders',
          volume: metrics.totalInvoices,
          isLakhs: true,
          prevValue: metrics.prevTotalInvoiceValue,
          prevVolume: metrics.prevTotalInvoices,
        };
      default:
        return {
          value: metrics.totalSalesValue,
          percentInc: metrics.totalSalesPercentInc,
          label: 'Total Sales',
          volumeLabel: 'Total Order',
          volume: metrics.totalSales,
          prevValue: metrics.prevTotalSalesValue,
          prevVolume: metrics.prevTotalSales,
          isLakhs: true,
        };
    }
  };

  const transformDataForTreemap = (data: MonthlySalesReportResponse) => {
    if (!data || !selectedMetric) return [];

    const routes = data.route.route;
    const treemapData = [];
    const othersGroup = [];
    let parentIndex = 0;

    routes.forEach((route) => {
      const toLakhs = (value: string) =>
        Math.round(((parseFloat(value) || 0) / 100000) * 10) / 10;

      if (route.route && route.route.length > 0) {
        const currentPalette =
          colorPalettes[parentIndex % colorPalettes.length];

        const children = route.route.map((child, childIndex: number) => {
          const metricData = getMetricValue(child.metrics, selectedMetric.id);
          const displayValue = metricData.isLakhs
            ? toLakhs(metricData.value)
            : parseFloat(metricData.value || '0');

          return {
            name: child.name,
            value: displayValue,
            percentInc: metricData.percentInc,
            metrics: child.metrics,
            metricType: selectedMetric.id,
            itemStyle: {
              color:
                currentPalette.children[
                  childIndex % currentPalette.children.length
                ],
            },
          };
        });

        const totalValue = children.reduce(
          (sum: number, child) => sum + child.value,
          0
        );

        treemapData.push({
          name: route.name,
          value: totalValue,
          itemStyle: {
            color: currentPalette.main,
          },
          children: children,
        });

        parentIndex++;
      } else {
        const metricData = getMetricValue(route.metrics, selectedMetric.id);
        const displayValue = metricData.isLakhs
          ? toLakhs(metricData.value)
          : parseFloat(metricData.value || '0');

        othersGroup.push({
          name: route.name,
          value: displayValue,
          metrics: route.metrics,
          percentInc: metricData.percentInc,
          metricType: selectedMetric.id,
          itemStyle: {
            color: '#E0E0E0',
          },
        });
      }
    });

    if (othersGroup.length > 0) {
      const othersPalette = colorPalettes[parentIndex % colorPalettes.length];
      const totalOthersValue = othersGroup.reduce(
        (sum: number, item) => sum + item.value,
        0
      );

      othersGroup.forEach((item, index) => {
        item.itemStyle.color =
          othersPalette.children[index % othersPalette.children.length];
      });

      treemapData.push({
        name: 'Others',
        value: totalOthersValue,
        itemStyle: {
          color: othersPalette.main,
        },
        children: othersGroup,
      });
    }

    return treemapData;
  };

  const treemapData = transformDataForTreemap(
    getMonthlySalesReportAPIResponse?.data
  );

  const option: EChartsOption = {
    tooltip: {
      trigger: 'item',
      backgroundColor: '#fff',
      borderColor: '#ccc',
      borderWidth: 1,
      extraCssText:
        'box-shadow: 0px 4px 20px rgba(0,0,0,0.1); border-radius: 10px; padding: 0;',
      formatter: function (params: any) {
        const data = params.data;
        const metrics = data?.metrics;
        if (!metrics || !selectedMetric) return '';

        const toLakhs = (num: string) =>
          '₹' + ((parseFloat(num) || 0) / 100000).toFixed(2) + 'L';

        const primaryMetricData = getMetricValue(metrics, selectedMetric.id);
        const percentInc = parseFloat(primaryMetricData.percentInc || '0');
        const percentColor = percentInc >= 0 ? 'positive' : 'negative';
        const arrow = percentInc >= 0 ? '↑' : '↓';

        const primaryValue = primaryMetricData.isLakhs
          ? toLakhs(primaryMetricData.value)
          : primaryMetricData.value;

        const isMeetingsMetrics = [
          MetricsEnum.MEETINGS_PLANED,
          MetricsEnum.MEETINGS_ACHIEVED,
        ].includes(selectedMetric.id);

        const generateHeaderSection = () => {
          return `
      <div class="monthly-sales-trends-tooltip-header">
        <div>
          <div class="monthly-sales-trends-primary-value">${primaryValue}</div>
          <div class="monthly-sales-trends-metric-label">${
            primaryMetricData.label
          }</div>
        </div>
        <div class="monthly-sales-trends-secondary-column">
          <div class="monthly-sales-trends-primary-value">${
            primaryMetricData.volume
          }</div>
          <div class="monthly-sales-trends-metric-label">${
            primaryMetricData.volumeLabel
          }</div>
        </div>
      </div>
      <div class="monthly-sales-trends-change-percent ${percentColor}">
        ${arrow} ${primaryMetricData.percentInc || '0'}% 
        <span class="monthly-sales-trends-prev-month">
          ${
            isMeetingsMetrics
              ? primaryMetricData.prevValue
              : toLakhs(primaryMetricData.prevValue)
          } (${primaryMetricData.prevVolume}) Last Month
        </span>
      </div>
      <div class="monthly-sales-trends-divider"></div>
    `;
        };

        let detailsHtml = '';

        if (!isMeetingsMetrics) {
          detailsHtml += `
      <div class="monthly-sales-trends-metric-row"><span>Meetings Planned</span><span>${metrics.meetingsPlanned}</span></div>
      <div class="monthly-sales-trends-metric-row"><span>Meetings Achieved</span><span>${metrics.meetingsAchieved}</span></div>
      <div class="monthly-sales-trends-divider"></div>
    `;
        }

        if (selectedMetric.id !== MetricsEnum.TOTAL_SALES) {
          detailsHtml += `
      <div class="monthly-sales-trends-metric-row"><span>Total Sales</span><span>${toLakhs(
        metrics.totalSalesValue
      )}</span></div>
      <div class="monthly-sales-trends-metric-row"><span>Total Orders</span><span>${
        metrics.totalSales
      }</span></div>
      <div class="monthly-sales-trends-divider"></div>
    `;
        }

        if (selectedMetric.id !== MetricsEnum.TOTAL_FIELD_SALES) {
          detailsHtml += `
      <div class="monthly-sales-trends-metric-row"><span>Total Field Sales Value</span><span>${toLakhs(
        metrics.totalFieldSalesValue
      )}</span></div>
      <div class="monthly-sales-trends-metric-row"><span>Total Field Sales Orders</span><span>${
        metrics.totalFieldSales
      }</span></div>
      ${
        selectedMetric.id !== MetricsEnum.TOTAL_INVOICE_VALUE
          ? `<div class="monthly-sales-trends-divider"></div>`
          : ''
      }
    `;
        }

        if (selectedMetric.id !== MetricsEnum.TOTAL_INVOICE_VALUE) {
          detailsHtml += `
      <div class="monthly-sales-trends-metric-row"><span>Total Invoice Value</span><span>${toLakhs(
        metrics.totalInvoiceValue
      )}</span></div>
      <div class="monthly-sales-trends-metric-row"><span>Total Invoiced Orders</span><span>${
        metrics.totalInvoices
      }</span></div>
    `;
        }

        return `
    <div class="monthly-sales-trends-tooltip-wrapper">
      <div class="monthly-sales-trends-tooltip-header-bar" style="background:${
        data?.itemStyle?.color || '#E6F5ED'
      }">
        ${data.name}
        <span class="monthly-sales-trends-tooltip-subtitle">${
          params.treePathInfo[1]?.name || ''
        }</span>
      </div>
      <div class="monthly-sales-trends-tooltip-body">
        ${generateHeaderSection()}
        ${detailsHtml}
      </div>
    </div>
  `;
      },
    },
    series: [
      {
        type: 'treemap',
        width: '100%',
        height: '100%',
        roam: false,
        nodeClick: false,
        breadcrumb: { show: false },
        label: {
          show: true,
          fontSize: 14,
          fontWeight: 'bold',
        },
        levels: [
          {
            itemStyle: {
              borderColor: '#fff',
              borderWidth: 0.3,
              gapWidth: 2.5,
              borderRadius: 4,
              borderJoin: 'round',
            },
          },
          {
            itemStyle: {
              borderColor: '#EAF8F2',
              borderWidth: 0.6,
              gapWidth: 2,
              borderRadius: 4,
              borderJoin: 'round',
            },
            label: {
              show: false,
            },
            emphasis: {
              disabled: true,
            },
            upperLabel: {
              align: 'center',
              show: true,
              fontSize: 16,
              color: '#262626',
              fontFamily: 'Segoe-UI-VF',
              position: ['50%', '50%'],
            },
          },
          {
            itemStyle: {
              borderColor: '#fff',
              borderWidth: 0.6,
              gapWidth: 1,
            },
            label: {
              show: true,
              fontSize: 14,
              fontWeight: 600,
              fontFamily: 'Segoe-UI-VF',
              color: '#262626',
              align: 'center',
              verticalAlign: 'middle',
              //   position: ['50%', '50%'],
              formatter: function (params: any) {
                const data = params.data;
                const percent = parseFloat(data.percentInc);
                const percentSymbol = percent >= 0 ? '+' : '';
                const suffix =
                  selectedMetric?.id === MetricsEnum.TOTAL_SALES ||
                  selectedMetric?.id === MetricsEnum.TOTAL_FIELD_SALES ||
                  selectedMetric?.id === MetricsEnum.TOTAL_INVOICE_VALUE
                    ? 'L'
                    : '';

                return `{valueStyle|${data.value}${suffix}}\n{nameStyle|${data.name}}\n{percentStyle|${percentSymbol}${data.percentInc}%}`;
              },
              rich: {
                valueStyle: {
                  fontSize: 18,
                  fontWeight: 600,
                  color: '#262626',
                  fontFamily: 'Segoe-UI-VF',
                },
                nameStyle: {
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#262626',
                  padding: [2, 0],
                  fontFamily: 'Segoe-UI-VF',
                },
                percentStyle: {
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#2ABB7F',
                  backgroundColor: '#fff',
                  borderRadius: 2,
                  padding: [2, 4],
                  fontFamily: 'Segoe-UI-VF',
                },
              },
            },
          },
        ],
        data: treemapData,
      },
    ],
  };

  useEffect(() => {
    if (allRoutesResponse.isLoading) return;
    getMonthlySalesReportAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        month: `${yearAndMonth.year}-${
          yearAndMonth.month < 9
            ? '0' + (yearAndMonth.month + 1)
            : yearAndMonth.month + 1
        }`,
        routeId: selectedFolderId,
      },
    });
  }, [yearAndMonth, selectedFolderId, allRoutesResponse]);

  useEffect(() => {
    getAllRoutes({
      sellerWorkspaceId: workspaceId,
      customerGroupType: 'ROUTE',
    });
  }, []);
  useEffect(() => {
    if (allRoutesResponse.isSuccess) {
      setSelectedFolderId(allRoutesResponse?.data?.folders?.[0]?.id);
    }
  }, [allRoutesResponse]);
  return {
    option,
    yearAndMonth,
    setYearAndMonth,
    getMonthlySalesReportAPIResponse,
    metricChips,
    setMetricChips,
    allRoutesResponse,
    selectedFolderId,
    setSelectedFolderId,
  };
};
