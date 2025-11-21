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
  SegmentAnalysisRequest,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { EChartsOption } from 'echarts';
import moment from 'moment';
import { AppliedDrilldownDataByLevel } from '../../SegmentAnalysis/hooks/useSegmentAnalysis';
interface SegmentAnalysisCardHookProps {
  segmentData: SegmentAnalysisResponse[];
  initialData?: SegmentAnalysisResponse[];
  segmentDimention: SegmentDimension;
  appliedFiltersData: DashboardAppliedFilter[];
  selectedDate?: any;
  metric: any;
  compare: boolean;
  defaultDrillDown?: boolean;
  appliedDrilldownDataByLevel?: AppliedDrilldownDataByLevel;
  transactionType: SegmentAnalysisRequest['transactionType'];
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
  appliedDrilldownDataByLevel,
  transactionType,
}: SegmentAnalysisCardHookProps) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getSegmentAnalysis] = useGetSegmentAnalysisMutation();
  const drilldownRef = useRef<number>(0); // Create a ref to track drilldown
  const [hoveredLabel, setHoveredLabel] = React.useState({
    show: false,
    name: '',
    x: 0,
    y: 0,
    chartOffsetX: 0,
    chartOffsetY: 0,
  });
  const [drilldownLevel, setDrillDownLevel] = React.useState(0);
  const [drillDownLevelToDataMap, setDrillDownLevelToDataMap] = React.useState<
    Record<number, SegmentAnalysisResponse[]>
  >({});
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [selectedDrilldownObj, setselectedDrilldownObj] = React.useState<{
    [level: number]: { id: string; name: string; value: string };
  }>({});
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
  const customerIdRef = useRef<string>('');
  const renderHeaderText = () => {
    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        return drilldownLevel === 1
          ? 'Product Dimensions'
          : 'Category Dimensions';
      case SegmentDimension.STATE:
        return drilldownLevel === 1
          ? 'District Dimensions'
          : drilldownLevel === 2
            ? 'Pincode Dimensions'
            : 'Location Dimensions';
      case SegmentDimension.CUSTOMER:
        return drilldownLevel === 1
          ? 'Category Dimensions'
          : drilldownLevel === 2
            ? 'Product Dimensions'
            : 'Customer Dimensions';
      default:
        return '';
    }
  };

  const renderSubHeaderText = () => {
    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        return ' / Products';
      case SegmentDimension.STATE:
        return drilldownLevel === 1 ? ' / Districts' : ' / Pincode';
      case SegmentDimension.CUSTOMER:
        return drilldownLevel === 1 ? ' / Categories' : ' / Products';
      default:
        return '';
    }
  };

  const getDrillDownProps = useCallback(() => {
    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        return [SegmentAnalysisEnum.CATEGORY, SegmentAnalysisEnum.PRODUCT];
      case SegmentDimension.STATE:
        return [
          SegmentAnalysisEnum.STATE,
          SegmentAnalysisEnum.DISTRICT,
          SegmentAnalysisEnum.PINCODE,
        ];
      case SegmentDimension.CUSTOMER:
        return [
          SegmentAnalysisEnum.CUSTOMER,
          SegmentAnalysisEnum.CATEGORY,
          SegmentAnalysisEnum.PRODUCT,
        ];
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
    let data = initialData?.length > 0 ? initialData : segmentData;

    if (drilldownRef.current > 1) {
      drilldownRef.current--;
      data = drillDownLevelToDataMap[drilldownRef.current];
      setDrillDownLevel(drilldownRef.current);
    } else {
      drilldownRef.current = 0;
      setDrillDownLevel(0);
    }
    console.log(
      data,
      drillDownLevelToDataMap,
      drilldownRef.current,
      selectedIndex,
      'drilldownRef.current'
    );
    const newColors =
      drilldownRef.current === 1
        ? generateColors(mainColors[(selectedIndex || 0) % mainColors?.length])
        : mainColors;
    setChartOptions({
      color: newColors,
      tooltip: {
        trigger: 'item',
      },
      dataset: [
        {
          source:
            data?.map((data, index) => ({
              value: data?.currPercent ?? '0',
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
    setPieChartData(generateBarChartData(data));
  }, [
    mainColors,
    segmentData,
    initialData,
    generateColors,
    drillDownLevelToDataMap,
    selectedIndex,
  ]);

  const fetchSegmentAnalysis = useCallback(
    async (
      type: SegmentAnalysisEnum,
      drilldownBy?: { type: SegmentAnalysisEnum; id: string },
      filters?: any
    ) => {
      let filteredData = { ...(filters || []) };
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
        transactionType,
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
      transactionType,
    ]
  );
  console.log(selectedIndex, 'selectedIndex');
  const handlePieChartClick = useCallback(
    (event: any) => {
      if (!event.data) return;
      console.log(event.data);
      if (
        segmentDimention === SegmentDimension.CATEGORY &&
        drilldownRef.current === 1
      )
        return;
      if (drilldownRef.current === 2) return;
      const drillDownProps = getDrillDownProps();
      if (
        segmentDimention === SegmentDimension.CUSTOMER &&
        drilldownRef.current === 0
      ) {
        customerIdRef.current = event?.data?.itemId;
      }
      fetchSegmentAnalysis(
        drillDownProps[drilldownRef.current + 1],
        {
          type: drillDownProps[drilldownRef.current],
          id: event?.data?.itemId,
        },
        drilldownRef.current === 1 &&
          segmentDimention === SegmentDimension.CUSTOMER &&
          customerIdRef.current
          ? { customer: [customerIdRef.current] }
          : undefined
      )
        .then((data) => {
          if ('data' in data) {
            const subData =
              data?.data?.map((item, index) => {
                return {
                  name: item?.companyName || item?.name,
                  value: item?.currPercent ? Number(item?.currPercent) : 0,
                  itemId: item?.id,
                  index,
                };
              }) || [];
            const newColors = generateColors(
              mainColors[event?.data?.index % mainColors?.length]
            );
            setChartOptions({
              color: drilldownRef.current + 1 > 1 ? mainColors : newColors,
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
            setDrillDownLevel((prev) => prev + 1);
            if (drilldownRef.current === 0) {
              setSelectedIndex(event?.data?.index);
            }
            drilldownRef.current++;
            setselectedDrilldownObj((prev) => ({
              ...prev,
              [drilldownRef.current]: {
                id: event?.data?.itemId,
                name: event?.data?.name,
                value: event?.data?.value,
              },
            }));
            setDrillDownLevelToDataMap((prev) => ({
              ...prev,
              [drilldownRef.current]: data?.data,
            }));
          }
        })
        .catch((e) => {
          console.error(e);
        });
    },
    [fetchSegmentAnalysis, getDrillDownProps, mainColors, segmentDimention]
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
      setDrillDownLevel(1);
      drilldownRef.current = 1;
      setselectedDrilldownObj({
        ...appliedDrilldownDataByLevel[segmentDimention],
      });
    }
  }, [appliedDrilldownDataByLevel, defaultDrillDown, segmentDimention]);

  useEffect(() => {
    setPieChartData(generateBarChartData(segmentData));
  }, [segmentData]);
  useEffect(() => {
    if (defaultDrillDown) {
      setDrillDownLevelToDataMap((prev) => {
        return {
          ...prev,
          0: initialData,
          1: segmentData,
        };
      });
    }
  }, [segmentData, defaultDrillDown, initialData]);
  return {
    pieChartData,
    hoveredLabel,
    setHoveredLabel,
    setDrillDownLevel,
    drilldownLevel,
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
