import React, { useEffect, useMemo, useState } from 'react';
import type { EChartsOption } from 'echarts';
import {
  getWorkspaceId,
  useAppSelector,
  useGetWeeklySalesReportMutation,
  useLazyGetAllGroupsQuery,
  useLazyGetAllSegmentsQuery,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { weeklySalesDummyData } from '../utils/dummyData';
import { formatIndianCurrency } from '../utils/commonFunctions';

const currentDate = new Date();
const currentYear = currentDate.getFullYear();
const currentMonth = currentDate.getMonth();

const formatDateRange = (startDate: string, endDate: string) => {
  if (!startDate || !endDate) return '';

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
};

export const useWeeklySalesTrends = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getWeeklySalesReportAPI, getWeeklySalesReportAPIResponse] =
    useGetWeeklySalesReportMutation();
  const [selectedSegment, setSelectedSegment] = useState({
    id: 'all',
    name: 'All Segments',
  });
  const [getSegmentsAPI] = useLazyGetAllSegmentsQuery();
  const [getAllRoutes, allRoutesResponse] = useLazyGetAllGroupsQuery();
  const [selectedFolderId, setSelectedFolderId] = useState<string | undefined>(
    undefined
  );
  const [selectedFolderName, setSelectedFolderName] = useState<
    string | undefined
  >(undefined);
  const [yearAndMonth, setYearAndMonth] = useState<{
    year: number;
    month: number;
  }>({
    year: currentYear,
    month: currentMonth,
  });

  const data = useMemo(
    () =>
      getWeeklySalesReportAPIResponse.data?.week?.length
        ? getWeeklySalesReportAPIResponse?.data
        : weeklySalesDummyData,
    [getWeeklySalesReportAPIResponse]
  );

  const weeks = useMemo(() => {
    const weekData = getWeeklySalesReportAPIResponse.data?.week?.length
      ? getWeeklySalesReportAPIResponse?.data?.week
      : weeklySalesDummyData.week;

    return weekData.map((w) => {
      const dateRange = formatDateRange(w.startDate, w.endDate);
      return dateRange ? `${w.name}\n${dateRange}` : w.name;
    });
  }, [getWeeklySalesReportAPIResponse]);

  const { convertedSalesData, salesUnit } = useMemo(() => {
    const allRawValues = [
      ...(data?.week.map((w) => parseFloat(w.totalSalesValue) || 0) || []),
      ...(data?.week.map((w) => parseFloat(w.totalFieldSales) || 0) || []),
      ...(data?.week.map((w) => parseFloat(w.totalInvoiceValue) || 0) || []),
    ].filter((val) => val > 0);

    const convertValue = (value: string) => {
      if (allRawValues.length === 0) {
        return Math.round(((parseFloat(value) || 0) / 100000) * 100) / 100;
      }

      const maxValue = Math.max(...allRawValues);
      let divisor: number;

      if (maxValue >= 1000000000) {
        // >= 10 Crores in paise
        divisor = 10000000; // Convert paise to crores
      } else if (maxValue >= 10000000) {
        // >= 1 Lakh in paise
        divisor = 10000000; // Convert paise to lakhs
      } else {
        divisor = 100000; // Convert paise to thousands
      }

      return Math.round(((parseFloat(value) || 0) / divisor) * 100) / 100;
    };

    // Determine appropriate unit based on maximum value
    let unit: string;

    if (allRawValues.length === 0) {
      unit = 'Thousands';
    } else {
      const maxValue = Math.max(...allRawValues);

      if (maxValue >= 1000000000) {
        // >= 10 Crores in paise
        unit = 'Crores';
      } else if (maxValue >= 10000000) {
        // >= 1 Lakh in paise
        unit = 'Lakhs';
      } else {
        unit = 'Thousands';
      }
    }

    return {
      convertedSalesData: {
        totalSales:
          data?.week.map((w) => convertValue(w.totalSalesValue)) || [],
        totalFieldSales:
          data?.week.map((w) => convertValue(w.totalFieldSales)) || [],
        totalInvoiceValue:
          data?.week.map((w) => convertValue(w.totalInvoiceValue)) || [],
      },
      salesUnit: unit,
    };
  }, [data]);

  const fetchSegmentsData = async (search: string) => {
    const response = await getSegmentsAPI({
      sellerWorkspaceId: workspaceId,
      pageNo: 1,
      pageSize: 20,
      ...(search.length > 0 ? { searchKey: search } : {}),
    }).unwrap();

    const data = (response?.segments || []).map((segment) => ({
      id: segment.id,
      title: segment.name,
    }));
    data.unshift({ id: 'all', title: 'All Segments' });
    return data;
  };

  const option: EChartsOption = {
    tooltip: {
      show: (getWeeklySalesReportAPIResponse.data?.week?.length || 0) > 0,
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
        const weekData = data?.week[dataIndex];

        if (!weekData) return '';
        const location = selectedFolderName || '';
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
              <span style="color: #000; font-size: 14px;">Total Sales - <span style="font-weight: 600;">${formatIndianCurrency(
                safe(weekData.totalSalesValue)
              )}</span></span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 8px; height: 8px; background-color: #A0D911; border-radius: 1px;"></div>
              <span style="color: #000; font-size: 14px;">Total Field Sales - <span style="font-weight: 600;">${formatIndianCurrency(
                safe(weekData.totalFieldSales)
              )}</span></span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 8px; height: 8px; background-color: #F95F53; border-radius: 50%;"></div>
              <span style="color: #000; font-size: 14px;">Total Invoice Value - <span style="font-weight: 600;">${formatIndianCurrency(
                safe(weekData.totalInvoiceValue)
              )}</span></span>
            </div>
          </div>
        `;
      },
    },
    legend: {
      selectedMode:
        (getWeeklySalesReportAPIResponse.data?.week?.length || 0) > 0,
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
      axisLabel: {
        fontSize: 12,
        color: '#666',
        interval: 0,
        rotate: 0,
        margin: 8,
        lineHeight: 16,
        rich: {
          weekName: {
            fontSize: 12,
            fontWeight: 'bold',
            color: '#333',
          },
          dateRange: {
            fontSize: 10,
            color: '#666',
          },
        },
      },
    },
    grid: {
      left: '3%',
      right: '3%',
      bottom: '15%',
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
          formatter: function (value: number) {
            return Math.round(value).toString();
          },
        },
        // Ensure unique tick values to avoid duplicates
        splitNumber: 5,
        minInterval: 1,
      },
      {
        type: 'value',
        name: `Total Sales (₹ ${salesUnit})`,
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
          formatter: function (value: number) {
            // Format based on the unit
            const unitSymbol =
              salesUnit === 'Crores' ? 'Cr' : salesUnit === 'Lakhs' ? 'L' : 'K';

            if (value >= 100) {
              return `${Math.round(value)}${unitSymbol}`;
            } else if (value >= 10) {
              return `${Math.round(value * 10) / 10}${unitSymbol}`;
            } else {
              return `${Math.round(value * 100) / 100}${unitSymbol}`;
            }
          },
        },
        // Ensure unique tick values to avoid duplicates
        splitNumber: 5,
        minInterval: 1,
      },
    ],
    series: [
      {
        name: 'Meetings Planned',
        type: 'line',
        data: data?.week.map((w) => Number(w.meetingsPlanned)) || [],
        smooth: true,
        symbol: `image://${SHARED_SVGS.YellowCircleFill}`,
        lineStyle: {
          type: 'dashed',
          color: '#F9C543',
        },
        symbolSize: 8,
        itemStyle: {
          color: '#F9C543',
        },
        yAxisIndex: 0,
      },
      {
        name: 'Meetings Achieved',
        type: 'line',
        data: data?.week.map((w) => Number(w.meetingsAchieved)) || [],
        smooth: true,
        symbol: `image://${SHARED_SVGS.BlueTriangleFill}`,
        symbolSize: 8,
        itemStyle: {
          color: '#2C7BE5',
        },
        yAxisIndex: 0,
      },
      {
        name: 'Total Sales',
        type: 'line',
        data: convertedSalesData.totalSales || [],
        smooth: true,
        symbol: `image://${SHARED_SVGS.GreenDiamondFill}`,
        symbolSize: 8,
        itemStyle: {
          color: '#00B96B',
        },
        yAxisIndex: 1,
      },
      {
        name: 'Total Field Sales',
        type: 'line',
        data: convertedSalesData.totalFieldSales || [],
        smooth: true,
        symbol: `image://${SHARED_SVGS.GreenSquareOutlined}`,
        symbolSize: 8,
        itemStyle: {
          color: '#50C796',
        },
        yAxisIndex: 1,
      },
      {
        name: 'Total Invoice Value',
        type: 'line',
        data: convertedSalesData.totalInvoiceValue || [],
        smooth: true,
        symbol: `image://${SHARED_SVGS.RedCircleOutlined}`,
        symbolSize: 8,
        itemStyle: {
          color: '#F95F53',
        },
        yAxisIndex: 1,
      },
    ],
  };

  useEffect(() => {
    if (!allRoutesResponse.isLoading) {
      getWeeklySalesReportAPI({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          month: `${yearAndMonth.year}-${
            yearAndMonth.month < 9
              ? '0' + (yearAndMonth.month + 1)
              : yearAndMonth.month + 1
          }`,
          routeId: selectedFolderId || '',
          dynamicSegmentId:
            selectedSegment.id === 'all' ? '' : selectedSegment.id,
        },
      });
    }
  }, [yearAndMonth, selectedSegment, selectedFolderId, allRoutesResponse]);

  useEffect(() => {
    getAllRoutes({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['ROUTE'],
    });
  }, []);

  useEffect(() => {
    if (allRoutesResponse.isSuccess) {
      setSelectedFolderId(allRoutesResponse?.data?.[0]?.folders?.[0]?.id);
      setSelectedFolderName('All Routes');
    }
  }, [allRoutesResponse]);

  return {
    option,
    getWeeklySalesReportAPIResponse,
    fetchSegmentsData,
    selectedSegment,
    setSelectedSegment,
    allRoutesResponse,
    selectedFolderId,
    setSelectedFolderId,
    yearAndMonth,
    setYearAndMonth,
    setSelectedFolderName,
  };
};
