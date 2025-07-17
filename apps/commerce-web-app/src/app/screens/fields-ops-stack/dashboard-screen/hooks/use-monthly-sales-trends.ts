import {
  MonthlySalesReportMetrics,
  MonthlySalesReportResponse,
  getWorkspaceId,
  useAppSelector,
  useGetMonthlySalesReportMutation,
  useLazyGetAllGroupsQuery,
} from '@zonofi/seller-rtk-store';
import { EChartsOption } from 'echarts';
import React, { useEffect, useState } from 'react';
import colorPalettes from '../utils/color-palettes';
import { greenArrowDataUri, redArrowDataUri } from '../utils/svgs';
import { dummyMonthlySalesReportResponse } from '../utils/dummyData';
enum MetricsEnum {
  TOTAL_SALES = 'TOTAL_SALES',
  MEETINGS_PLANED = 'MEETINGS_PLANED',
  MEETINGS_ACHIEVED = 'MEETINGS_ACHIEVED',
  TOTAL_FIELD_SALES = 'TOTAL_FIELD_SALES',
  TOTAL_INVOICE_VALUE = 'TOTAL_INVOICE_VALUE',
}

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
  function formatIndianCurrency(paiseStr: string | number): string {
    const paise = parseFloat(
      (typeof paiseStr === 'number' ? paiseStr.toString() : paiseStr) || '0'
    );
    const rupees = paise / 100; // Convert paise to rupees

    if (rupees >= 10_000_000) {
      return `₹${(rupees / 10_000_000).toFixed(2)} Cr`;
    } else if (rupees >= 1_000_000) {
      return `₹${(rupees / 1_000_000).toFixed(2)} M`;
    } else if (rupees >= 1_000) {
      return `₹${(rupees / 1_000).toFixed(2)} K`;
    } else {
      return `₹${rupees.toFixed(2)}`;
    }
  }

  const transformDataForTreemap = (data: MonthlySalesReportResponse) => {
    if (!data || !selectedMetric) return [];

    const routes = data?.route?.route || [];
    const treemapData = [];
    const othersGroup = [];
    let parentIndex = 0;

    routes.forEach((route) => {
      if (route.route && route.route.length > 0) {
        const currentPalette =
          colorPalettes[parentIndex % colorPalettes.length];

        const children = route.route.map((child, childIndex: number) => {
          const metricData = getMetricValue(child.metrics, selectedMetric.id);
          return {
            name: child.name,
            value: Number(metricData.value),
            percentInc: metricData.percentInc,
            metrics: child.metrics,
            metricType: selectedMetric.id,
            itemStyle: {
              color:
                currentPalette.children[
                  childIndex % currentPalette.children.length
                ],
            },
            emphasis: {
              itemStyle: {
                borderColor: currentPalette.children.at(-4),
                borderWidth: 0.6,
                gapWidth: 1,
                borderRadius: 4,
              },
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
            borderColor: currentPalette.main,
          },
          children: children,
        });

        parentIndex++;
      } else {
        const metricData = getMetricValue(route.metrics, selectedMetric.id);
        othersGroup.push({
          name: route.name,
          value: Number(metricData.value),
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
          borderColor: othersPalette.main,
        },
        children: othersGroup,
      });
    }

    return treemapData;
  };

  const treemapData = transformDataForTreemap(
    getMonthlySalesReportAPIResponse?.data?.route &&
      getMonthlySalesReportAPIResponse?.data?.route?.route?.length > 0
      ? getMonthlySalesReportAPIResponse?.data
      : dummyMonthlySalesReportResponse
  );

  const option: EChartsOption = {
    tooltip: {
      show:
        getMonthlySalesReportAPIResponse?.data?.route &&
        getMonthlySalesReportAPIResponse?.data?.route?.route?.length > 0,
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

        const primaryMetricData = getMetricValue(metrics, selectedMetric.id);
        const percentInc = parseFloat(primaryMetricData.percentInc || '0');
        const percentColor = percentInc >= 0 ? 'positive' : 'negative';
        const arrow = percentInc >= 0 ? greenArrowDataUri : redArrowDataUri;

        const primaryValue = primaryMetricData.isLakhs
          ? formatIndianCurrency(Number(primaryMetricData.value))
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
        <img width=10 src="${arrow}"/> ${primaryMetricData.percentInc || '0'}% 
        <span class="monthly-sales-trends-prev-month">
          ${
            isMeetingsMetrics
              ? primaryMetricData.prevValue
              : formatIndianCurrency(Number(primaryMetricData.prevValue))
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
      <div class="monthly-sales-trends-metric-row"><span>Total Sales</span><span>${formatIndianCurrency(
        Number(metrics.totalSalesValue)
      )}</span></div>
      <div class="monthly-sales-trends-metric-row"><span>Total Orders</span><span>${
        metrics.totalSales
      }</span></div>
      <div class="monthly-sales-trends-divider"></div>
    `;
        }

        if (selectedMetric.id !== MetricsEnum.TOTAL_FIELD_SALES) {
          detailsHtml += `
      <div class="monthly-sales-trends-metric-row"><span>Total Field Sales Value</span><span>${formatIndianCurrency(
        Number(metrics.totalFieldSalesValue)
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
      <div class="monthly-sales-trends-metric-row"><span>Total Invoice Value</span><span>${formatIndianCurrency(
        Number(metrics.totalInvoiceValue)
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
        visibleMin: 1,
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
              borderRadius: 4,
            },
            visibleMin: 1000,

            label: {
              show: true,
              fontSize: 14,
              fontWeight: 600,
              fontFamily: 'Segoe-UI-VF',
              color: '#262626',
              align: 'center',
              position: ['50%', '45%'],
              lineHeight: 16,
              overflow: 'truncate',
              formatter: function (params: any) {
                const data = params.data;
                const percent = parseFloat(data.percentInc);
                const percentSymbol = percent >= 0 ? '🡥+' : '🡧';

                const percentStyle =
                  percent >= 0 ? 'percentPositive' : 'percentNegative';
                const value =
                  selectedMetric?.id === MetricsEnum.TOTAL_SALES ||
                  selectedMetric?.id === MetricsEnum.TOTAL_FIELD_SALES ||
                  selectedMetric?.id === MetricsEnum.TOTAL_INVOICE_VALUE
                    ? formatIndianCurrency(data.value)
                    : data.value;
                return `{valueStyle|${value}}\n{nameStyle|${data.name}}\n{${percentStyle}|${percentSymbol}${data.percentInc}%}`;
              },
              rich: {
                valueStyle: {
                  fontSize: 21,
                  fontWeight: 600,
                  color: '#262626',
                  fontFamily: 'Segoe-UI-VF',
                },
                nameStyle: {
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#262626',
                  padding: 4,
                  fontFamily: 'Segoe-UI-VF',
                  lineHeight: 24,
                },
                percentPositive: {
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#2ABB7F',
                  backgroundColor: '#fff',
                  borderRadius: 4,
                  padding: [2, 4],
                  fontFamily: 'Segoe-UI-VF',
                },
                percentNegative: {
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#F44336',
                  backgroundColor: '#fff',
                  borderRadius: 4,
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
