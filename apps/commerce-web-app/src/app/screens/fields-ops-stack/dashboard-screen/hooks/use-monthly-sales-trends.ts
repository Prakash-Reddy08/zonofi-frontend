import { EChartsOption } from 'echarts';
import React from 'react';
const mockData = {
  route: {
    name: 'Hyderabad',
    route: [
      {
        name: 'L.B. Nagar',
        metrics: {
          totalSales: '8200000',
          totalSalesPercentInc: '10.2',
          meetingsPlanned: '720',
          meetingsPlannedPercentInc: '5.0',
          meetingsAchieved: '680',
          meetingsAchievedPercentInc: '7.5',
          totalFieldSales: '7900000',
          totalFieldSalesPercentInc: '9.0',
          totalInvoiceValue: '8100000',
          totalInvoiceValuePercentInc: '10.1',
        },
      },
      {
        name: 'shad Nagar',
        metrics: {
          totalSales: '8200000',
          totalSalesPercentInc: '10.2',
          meetingsPlanned: '320',
          meetingsPlannedPercentInc: '5.0',
          meetingsAchieved: '680',
          meetingsAchievedPercentInc: '7.5',
          totalFieldSales: '7900000',
          totalFieldSalesPercentInc: '9.0',
          totalInvoiceValue: '8100000',
          totalInvoiceValuePercentInc: '10.1',
        },
      },
      {
        name: 'Prakash Nagar',
        metrics: {
          totalSales: '8200000',
          totalSalesPercentInc: '10.2',
          meetingsPlanned: '520',
          meetingsPlannedPercentInc: '5.0',
          meetingsAchieved: '680',
          meetingsAchievedPercentInc: '7.5',
          totalFieldSales: '7900000',
          totalFieldSalesPercentInc: '9.0',
          totalInvoiceValue: '8100000',
          totalInvoiceValuePercentInc: '10.1',
        },
      },
      {
        name: 'North Division',
        route: [
          {
            name: 'Mahankali',
            metrics: {
              totalSales: '3700000',
              totalSalesPercentInc: '2.5',
              meetingsPlanned: '400',
              meetingsPlannedPercentInc: '1.2',
              meetingsAchieved: '300',
              meetingsAchievedPercentInc: '1.8',
              totalFieldSales: '3500000',
              totalFieldSalesPercentInc: '2.0',
              totalInvoiceValue: '3600000',
              totalInvoiceValuePercentInc: '2.3',
            },
          },
          {
            name: 'Secunderabad',
            metrics: {
              totalSales: '4100000',
              totalSalesPercentInc: '3.0',
              meetingsPlanned: '420',
              meetingsPlannedPercentInc: '1.5',
              meetingsAchieved: '380',
              meetingsAchievedPercentInc: '2.0',
              totalFieldSales: '3900000',
              totalFieldSalesPercentInc: '2.8',
              totalInvoiceValue: '4000000',
              totalInvoiceValuePercentInc: '3.0',
            },
          },
        ],
      },
      {
        name: 'South Division',
        route: [
          {
            name: 'Charminar',
            metrics: {
              totalSales: '2900000',
              totalSalesPercentInc: '1.8',
              meetingsPlanned: '300',
              meetingsPlannedPercentInc: '1.0',
              meetingsAchieved: '250',
              meetingsAchievedPercentInc: '1.3',
              totalFieldSales: '2800000',
              totalFieldSalesPercentInc: '1.5',
              totalInvoiceValue: '2850000',
              totalInvoiceValuePercentInc: '1.7',
            },
          },
        ],
      },
      {
        name: 'East Division',
        route: [
          {
            name: 'Hayathnagar',
            metrics: {
              totalSales: '3200000',
              totalSalesPercentInc: '2.1',
              meetingsPlanned: '330',
              meetingsPlannedPercentInc: '1.1',
              meetingsAchieved: '300',
              meetingsAchievedPercentInc: '1.6',
              totalFieldSales: '3100000',
              totalFieldSalesPercentInc: '1.9',
              totalInvoiceValue: '3150000',
              totalInvoiceValuePercentInc: '2.0',
            },
          },
          {
            name: 'Nagole',
            metrics: {
              totalSales: '3100000',
              totalSalesPercentInc: '2.0',
              meetingsPlanned: '320',
              meetingsPlannedPercentInc: '1.0',
              meetingsAchieved: '290',
              meetingsAchievedPercentInc: '1.5',
              totalFieldSales: '3000000',
              totalFieldSalesPercentInc: '1.7',
              totalInvoiceValue: '3050000',
              totalInvoiceValuePercentInc: '1.8',
            },
          },
        ],
      },
      {
        name: 'West Division',
        route: [
          {
            name: 'Gachibowli',
            metrics: {
              totalSales: '5000000',
              totalSalesPercentInc: '4.0',
              meetingsPlanned: '520',
              meetingsPlannedPercentInc: '2.0',
              meetingsAchieved: '480',
              meetingsAchievedPercentInc: '2.5',
              totalFieldSales: '4900000',
              totalFieldSalesPercentInc: '3.8',
              totalInvoiceValue: '4950000',
              totalInvoiceValuePercentInc: '3.9',
            },
          },
          {
            name: 'Kukatpally',
            metrics: {
              totalSales: '4800000',
              totalSalesPercentInc: '3.9',
              meetingsPlanned: '500',
              meetingsPlannedPercentInc: '1.9',
              meetingsAchieved: '460',
              meetingsAchievedPercentInc: '2.3',
              totalFieldSales: '4700000',
              totalFieldSalesPercentInc: '3.5',
              totalInvoiceValue: '4750000',
              totalInvoiceValuePercentInc: '3.7',
            },
          },
        ],
      },
    ],
  },
};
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
];
export const useMonthlySalesTrends = () => {
  const transformDataForTreemap = (data: any) => {
    const routes = data.route.route;
    const treemapData = [];
    const othersGroup = [];
    let parentIndex = 0;

    routes.forEach((route: any) => {
      const toLakhs = (value: string) =>
        Math.round(((parseFloat(value) || 0) / 100000) * 10) / 10;

      if (route.route && route.route.length > 0) {
        const currentPalette =
          colorPalettes[parentIndex % colorPalettes.length];

        const children = route.route.map((child: any, childIndex: number) => ({
          name: child.name,
          value: toLakhs(child.metrics.totalSales),
          percentInc: child.metrics.totalSalesPercentInc,
          metrics: child.metrics,
          itemStyle: {
            color:
              currentPalette.children[
                childIndex % currentPalette.children.length
              ],
          },
        }));

        const totalValue = children.reduce(
          (sum: number, child: any) => sum + child.value,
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
        othersGroup.push({
          name: route.name,
          value: toLakhs(route.metrics.totalSales),
          metrics: route.metrics,
          percentInc: route.metrics.totalSalesPercentInc,
          itemStyle: {
            color: '#E0E0E0',
          },
        });
      }
    });

    if (othersGroup.length > 0) {
      const othersPalette = colorPalettes[parentIndex % colorPalettes.length];
      const totalOthersValue = othersGroup.reduce(
        (sum: number, item: any) => sum + item.value,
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
  const treemapData = transformDataForTreemap(mockData);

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
        if (!metrics) return '';

        const toLakhs = (num: string) =>
          '₹' + ((parseFloat(num) || 0) / 100000).toFixed(2) + ' Lakhs';

        const percentInc = parseFloat(metrics.meetingsPlannedPercentInc || 0);
        const percentColor = percentInc >= 0 ? '#2ABB7F' : '#F44336';
        const arrow = percentInc >= 0 ? '↑' : '↓';

        return `
      <div style="font-family: 'Segoe UI', sans-serif; width: 250px; border-radius: 10px; overflow: hidden;">
        <div style="background: ${
          data?.itemStyle?.color || '#E6F5ED'
        }; padding: 8px 12px; font-weight: bold; font-size: 16px; color: #222;">
          ${data.name}
          <span style="float: right; font-size: 12px; font-weight: normal; color: #555;">${
            params.treePathInfo[1]?.name || ''
          }</span>
        </div>
        <div style="padding: 12px; font-size: 13px; color: #444;">
          <div style="margin-bottom: 8px;">
            <strong style="font-size: 20px; color: #222;">${
              metrics.meetingsPlanned
            }</strong>
            <span style="color: ${percentColor}; font-weight: 600; margin-left: 6px;">${arrow} ${
          metrics.meetingsPlannedPercentInc
        }%</span>
            <div style="color: #888; font-size: 12px;">Meetings Planned</div>
          </div>
          <div style="margin: 4px 0;">
            <strong>${
              metrics.meetingsAchieved
            }</strong> <span style="color: #888; font-size: 12px;">Meetings Achieved</span>
          </div>
          <div style="margin: 4px 0;">
            <strong>${toLakhs(
              metrics.totalSales
            )}</strong> <span style="color: #888; font-size: 12px;">Total Sales</span>
          </div>
          <div style="margin: 4px 0;">
            <strong>${toLakhs(
              metrics.totalFieldSales
            )}</strong> <span style="color: #888; font-size: 12px;">Total Field Sales</span>
          </div>
          <div style="margin: 4px 0;">
            <strong>${toLakhs(
              metrics.totalInvoiceValue
            )}</strong> <span style="color: #888; font-size: 12px;">Total Invoice Value</span>
          </div>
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
        // upperLabel: {
        //   show: true,
        //   align: 'center',
        // },
        levels: [
          {
            itemStyle: {
              borderColor: 'transparent',
              borderWidth: 0,
              gapWidth: 0,
              borderRadius: 0,
            },
          },
          {
            itemStyle: {
              borderColor: '#EAF8F2',
              borderWidth: 0.6,
              gapWidth: 1,
              borderRadius: 4,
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
              position: ['50%', '50%'],
              formatter: function (params: any) {
                const data = params.data;
                const percent = parseFloat(data.percentInc);
                const percentSymbol = percent >= 0 ? '+' : '';
                return `{valueStyle|${data.value}L}\n{nameStyle|${data.name}}\n{percentStyle|${percentSymbol}${data.percentInc}%}`;
              },
              rich: {
                valueStyle: {
                  fontSize: 16,
                  fontWeight: 600,
                  color: '#262626',
                  fontFamily: 'Segoe-UI-VF',
                },
                nameStyle: {
                  fontSize: 10,
                  fontWeight: 600,
                  color: '#262626',
                  padding: [2, 0],
                  fontFamily: 'Segoe-UI-VF',
                },
                percentStyle: {
                  fontSize: 10,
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

  return { option };
};
