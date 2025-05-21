import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  SegmentAnalysisResponse,
  SegmentDimension,
  SegmentAnalysisEnum,
  useGetSegmentAnalysisMutation,
  DashboardAppliedFilter,
  useAppSelector,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { EChartsOption } from 'echarts';
import moment from 'moment';
interface SegmentAnalysisCardHookProps {
  segmentData: SegmentAnalysisResponse[];
  initialData?: SegmentAnalysisResponse[];
  segmentDimention: SegmentDimension;
  appliedFiltersData: DashboardAppliedFilter[];
  selectedDate?: any;
  metric: any;
  compare: boolean;
  defaultDrillDown?: boolean;
}

export const useSegmentAnalysisCard = ({
  segmentData,
  segmentDimention,
  appliedFiltersData,
  compare,
  metric,
  selectedDate,
  defaultDrillDown,
  initialData,
}: SegmentAnalysisCardHookProps) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getSegmentAnalysis] = useGetSegmentAnalysisMutation();
  const drilldownRef = useRef<boolean>(false); // Create a ref to track drilldown
  const [hoveredLabel, setHoveredLabel] = React.useState({
    show: false,
    name: '',
    x: 0,
    y: 0,
    chartOffsetX: 0,
    chartOffsetY: 0,
  });
  const [drilldown, setDrillDown] = React.useState(false);
  const [selectedDrilldownObj, setselectedDrilldownObj] = React.useState<{
    id: string;
    name: string;
    value: number;
  }>();
  const [chartOptions, setChartOptions] = useState<EChartsOption>({});
  const [pieChartData, setPieChartData] = useState([]);
  const mainColors = useMemo(
    () =>
      Object.keys(theme.pieChartColorVarients)?.map(
        (x) => theme.pieChartColorVarients[x]
      ),
    [theme.pieChartColorVarients]
  );
  const pieChartDrillDownColorVariants2 =
    theme?.pieChartDrillDownColorVariants2;

  const renderHeaderText = () => {
    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        return drilldown ? 'Product Dimensions' : 'Category Dimensions';
      case SegmentDimension.STATE:
        return drilldown ? 'District Dimensions' : 'Location Dimensions';
      case SegmentDimension.CUSTOMER:
        return drilldown ? 'Category Dimensions' : 'Customer Dimensions';
      default:
        return '';
    }
  };

  const renderSubHeaderText = () => {
    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        return ' / Products';
      case SegmentDimension.STATE:
        return ' / Districts';
      case SegmentDimension.CUSTOMER:
        return ' / Category';
      default:
        return '';
    }
  };

  const getDrillDownProps = useCallback(() => {
    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        return [SegmentAnalysisEnum.PRODUCT, SegmentAnalysisEnum.CATEGORY];
      case SegmentDimension.STATE:
        return [SegmentAnalysisEnum.DISTRICT, SegmentAnalysisEnum.STATE];
      case SegmentDimension.CUSTOMER:
        return [SegmentAnalysisEnum.CATEGORY, SegmentAnalysisEnum.CUSTOMER];
      default:
        return [];
    }
  }, [segmentDimention]);

  const isPieChart = useMemo(() => {
    return pieChartData?.length > 0
      ? pieChartData
      : [
          { id: 1, name: 'Category 1', value: 10 },
          { id: 2, name: 'Category 2', value: 20 },
          { id: 3, name: 'Category 3', value: 30 },
          { id: 4, name: 'Category 4', value: 40 },
          { id: 5, name: 'Category 5', value: 50 },
        ];
  }, [pieChartData]);

  const generateColors = (color: string) => {
    const colors = [];
    for (let i = 0; i < 10; i++) {
      colors.push(pieChartDrillDownColorVariants2?.[color]?.[i] || '');
    }

    return colors;
  };
  const generateBarChartData = useCallback(
    (segmentData?: SegmentAnalysisResponse[]) => {
      const data =
        segmentData?.map((item) => {
          return {
            id: item?.id,
            name: item?.companyName || item?.name,
            value: item?.currPercent ? Number(item?.currPercent) : 0,
            valueIncrease:
              item?.percentInc && item?.percentInc !== 'NaN'
                ? Number(item?.percentInc)
                : 0,
          };
        }) || [];
      return data;
    },
    []
  );
  const updateChartToDefaultData = useCallback(() => {
    setChartOptions({
      color: mainColors,
      tooltip: {
        trigger: 'item',
      },
      dataset: [
        {
          source:
            (initialData?.length > 0 ? initialData : segmentData)?.map(
              (data, index) => ({
                value: data?.currPercent ?? '0',
                name: data?.companyName || data?.name,
                itemId: data?.id,
                groupId: data?.name,
                index,
              })
            ) || [],
        },
      ],
      series: [
        {
          type: 'pie',
          id: 'segmentAnalysisCard',
          encode: {
            value: 'value',
            itemName: 'name',
            itemId: 'itemId',
            itemGroupId: 'groupId',
          },
          radius: window.innerWidth < 768 ? ['30%', '40%'] : ['30%', '50%'],
          label: {
            fontSize: window.innerWidth < 768 ? 10 : 14,
            fontFamily: 'Segoe-UI-VF',
          },
          universalTransition: {
            enabled: true,
            divideShape: 'split',
          },
          animationDurationUpdate: 1000,
        },
      ],
    });
    setPieChartData(
      generateBarChartData(initialData?.length > 0 ? initialData : segmentData)
    );
  }, [mainColors, segmentData, initialData]);

  const fetchSegmentAnalysis = useCallback(
    async (
      type: SegmentAnalysisEnum,
      drilldownBy?: { type: SegmentAnalysisEnum; id: string }
    ) => {
      let filteredData = {};
      appliedFiltersData
        ?.filter((x) => x?.options?.length > 0)
        ?.forEach((y) => {
          filteredData = {
            ...filteredData,
            [y?.name]: y?.options?.map((x) => x?.id),
          };
        });

      const payload = {
        sellerWorkspaceId: workspaceId,
        startDate: moment(selectedDate?.range().startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(selectedDate?.range().endDate)
          .format('YYYY-MM-DD')
          .toString(),
        compare,
        metric,
        type,
        filters: {
          ...filteredData,
        },
        ...(drilldownBy ? { drilldownBy } : {}),
      };

      return getSegmentAnalysis(payload);
    },
    [
      appliedFiltersData,
      compare,
      getSegmentAnalysis,
      metric,
      selectedDate,
      workspaceId,
    ]
  );
  const handlePieChartClick = useCallback(
    (event: any) => {
      if (!event.data) return;
      if (drilldownRef.current) return;
      fetchSegmentAnalysis(getDrillDownProps()[0], {
        type: getDrillDownProps()[1],
        id: event?.data?.itemId,
      })
        .then((data) => {
          if ('data' in data) {
            const subData =
              data?.data?.map((item) => {
                return {
                  name: item?.companyName || item?.name,
                  value: item?.currPercent ? Number(item?.currPercent) : 0,
                  itemId: item?.id,
                };
              }) || [];
            const newColors = generateColors(
              mainColors[event?.data?.index % mainColors?.length]
            );
            setChartOptions({
              color: newColors,
              dataset: [{ source: subData }],
              series: [
                {
                  type: 'pie',
                  id: 'segmentAnalysisCard',
                  dataGroupId: event?.data?.name,
                  encode: {
                    value: 'value',
                    itemName: 'name',
                  },
                  radius:
                    window.innerWidth < 768 ? ['30%', '40%'] : ['30%', '50%'],
                  label: {
                    fontSize: window.innerWidth < 768 ? 10 : 14,
                    fontFamily: 'Segoe-UI-VF',
                  },
                  universalTransition: {
                    enabled: true,
                    divideShape: 'clone',
                  },
                },
              ],
            });
            setPieChartData(generateBarChartData(data?.data));
            setselectedDrilldownObj({
              id: event?.data?.itemId,
              name: event?.data?.name,
              value: event?.data?.value,
            });
            setDrillDown(true);
            drilldownRef.current = true;
          }
        })
        .catch((e) => {
          console.error(e);
        });
    },
    [fetchSegmentAnalysis, getDrillDownProps, mainColors]
  );
  useEffect(() => {
    setChartOptions({
      color: defaultDrillDown ? generateColors(mainColors[0]) : mainColors,
      tooltip: {
        trigger: 'item',
      },
      dataset: [
        {
          source:
            segmentData?.map((data, index) => ({
              value: data?.currPercent ? Number(data?.currPercent) : 0,
              name: data?.companyName || data?.name,
              itemId: data?.id,
              groupId: data?.name,
              index,
            })) || [],
        },
      ],
      series: [
        {
          type: 'pie',
          id: 'segmentAnalysisCard',
          encode: {
            value: 'value',
            itemName: 'name',
            itemId: 'itemId',
            itemGroupId: 'groupId',
          },
          radius: window.innerWidth < 768 ? ['30%', '40%'] : ['30%', '50%'],
          label: {
            fontSize: window.innerWidth < 768 ? 10 : 14,
            fontFamily: 'Segoe-UI-VF',
          },
          universalTransition: {
            enabled: true,
            divideShape: 'split',
          },
          animationDurationUpdate: 1000,
        },
      ],
    });
  }, [mainColors, segmentData]);
  useEffect(() => {
    if (defaultDrillDown) {
      setDrillDown(true);
      drilldownRef.current = true;
      setselectedDrilldownObj({
        id: segmentDimention,
        name: segmentDimention,
        value: 0,
      });
    }
  }, [defaultDrillDown]);

  useEffect(() => {
    setPieChartData(generateBarChartData(segmentData));
  }, [segmentData]);
  return {
    pieChartData,
    hoveredLabel,
    setHoveredLabel,
    setDrillDown,
    drilldown,
    headerText: renderHeaderText(),
    subHeaderText: renderSubHeaderText(),
    selectedDrilldownObj,
    setselectedDrilldownObj,
    getDrillDownProps,
    isPieChart,
    chartOptions,
    handlePieChartClick,
    updateChartToDefaultData,
    drilldownRef,
  };
};
