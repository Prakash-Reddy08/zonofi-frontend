import React, { useEffect, useMemo, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useGetSegmentAnalysisMutation,
  SegmentAnalysisEnum,
  Metric,
  SegmentDimension,
  DashboardFilterTypeEnum,
  DashboardAppliedFilter,
  SegmentAnalysisRequest,
} from '@zonofi/seller-rtk-store';
import { SelectedDateRange } from '@zonofi/shared';
import moment from 'moment';
import { useFilters } from '../../CompanyHome/hooks/useFilters';

interface SegmentAnalysisHookProps {
  selectedDate: SelectedDateRange;
  compare: boolean;
}

export type AppliedDrilldownDataByLevel = {
  [key in SegmentDimension]?: {
    [level: number]: {
      id: string;
      name: string;
      value: string;
    };
  };
};
export const useSegmentAnalysis = ({
  selectedDate,
  compare,
}: SegmentAnalysisHookProps) => {
  const [fetchProductCategoryLines, productCategoryLinesResponse] =
    useGetSegmentAnalysisMutation();
  const [fetchStateDistrictLines, stateDistrictResponse] =
    useGetSegmentAnalysisMutation();
  const [fetchCustomerCategoryLines, customerCategoryResponse] =
    useGetSegmentAnalysisMutation();
  const [fetchProductLines, productLinesResponse] =
    useGetSegmentAnalysisMutation();
  const [fetchDistrictLines, fetchDistrictLinesResponse] =
    useGetSegmentAnalysisMutation();
  const [fetchCustomerLines, fetchCustomerLinesResponse] =
    useGetSegmentAnalysisMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [metric, setMetric] = useState<Metric>(Metric.VALUE);
  const [comboView, setComboView] = useState<boolean>(true);
  const dateRange = useMemo(() => selectedDate.range(), [selectedDate]);
  const [defaultDrillDown, setDefaultDrillDown] = useState(false);
  const [districtLineDrillDown, setDistrictLineDrillDown] = useState(false);
  const [customerLineDrillDown, setCustomerLineDrillDown] = useState(false);
  const [transactionType, setTransactionType] =
    useState<SegmentAnalysisRequest['transactionType']>('invoice');
  const dropDownOptions = useMemo(
    () => [
      {
        label: 'Order',
        value: 'order',
      },
      {
        label: 'Invoice',
        value: 'invoice',
      },
    ],
    []
  );
  const fetchSegmentAnalysis = (
    segmentDimention: SegmentDimension,
    type: SegmentAnalysisEnum,
    drilldownBy?: { type: SegmentAnalysisEnum; id: string },
    appliedFiltersData?: DashboardAppliedFilter[]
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
      transactionType,
      ...(drilldownBy ? { drilldownBy } : {}),
    };

    switch (segmentDimention) {
      case SegmentDimension.CATEGORY:
        fetchProductCategoryLines(payload);
        break;
      case SegmentDimension.CUSTOMER:
        fetchCustomerCategoryLines(payload);
        break;
      case SegmentDimension.STATE:
        fetchStateDistrictLines(payload);
        break;
      default:
        break;
    }
  };
  const [appliedDrilldownDataByLevel, setAppliedDrilldownDataByLevel] =
    useState<AppliedDrilldownDataByLevel>({
      [SegmentDimension.CATEGORY]: {
        0: {
          id: SegmentDimension.CATEGORY,
          name: SegmentDimension.CATEGORY,
          value: '0',
        },
      },
      [SegmentDimension.CUSTOMER]: {
        0: {
          id: SegmentDimension.CUSTOMER,
          name: SegmentDimension.CUSTOMER,
          value: '0',
        },
      },
      [SegmentDimension.STATE]: {
        0: {
          id: SegmentDimension.STATE,
          name: SegmentDimension.STATE,
          value: '0',
        },
      },
    });
  const fetchProducts = (id?: string) => {
    let filteredData = {};
    appliedFiltersData
      ?.filter((x) => x?.options?.length > 0)
      ?.forEach((y) => {
        filteredData = {
          ...filteredData,
          [y?.name]: y?.options?.map((x) => x?.id),
        };
      });
    fetchProductLines({
      sellerWorkspaceId: workspaceId,
      startDate: moment(selectedDate?.range().startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(selectedDate?.range().endDate)
        .format('YYYY-MM-DD')
        .toString(),
      compare,
      metric,
      type: SegmentAnalysisEnum.PRODUCT,
      filters: {
        ...filteredData,
      },
      transactionType,
      drilldownBy: {
        type: 'category',
        id: id || '',
      },
    });
    setDefaultDrillDown(true);
  };
  const fetchDistrict = (id: string) => {
    let filteredData = {};
    appliedFiltersData
      ?.filter((x) => x?.options?.length > 0)
      ?.forEach((y) => {
        filteredData = {
          ...filteredData,
          [y?.name]: y?.options?.map((x) => x?.id),
        };
      });
    fetchDistrictLines({
      sellerWorkspaceId: workspaceId,
      startDate: moment(selectedDate?.range().startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(selectedDate?.range().endDate)
        .format('YYYY-MM-DD')
        .toString(),
      compare,
      metric,
      type: SegmentAnalysisEnum.DISTRICT,
      filters: {
        ...filteredData,
      },
      transactionType,
      drilldownBy: {
        type: 'state',
        id: id || '',
      },
    });
    setDistrictLineDrillDown(true);
  };
  const fetchCustomer = (id: string) => {
    let filteredData = {};
    appliedFiltersData
      ?.filter((x) => x?.options?.length > 0)
      ?.forEach((y) => {
        filteredData = {
          ...filteredData,
          [y?.name]: y?.options?.map((x) => x?.id),
        };
      });
    fetchCustomerLines({
      sellerWorkspaceId: workspaceId,
      startDate: moment(selectedDate?.range().startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(selectedDate?.range().endDate)
        .format('YYYY-MM-DD')
        .toString(),
      compare,
      metric,
      type: SegmentAnalysisEnum.CUSTOMER,
      filters: {
        ...filteredData,
      },
      transactionType,
      drilldownBy: {
        type: 'customer',
        id: id || '',
      },
    });
    setCustomerLineDrillDown(true);
  };
  const fetchSegmentAnalysisData = (
    appliedFiltersData?: DashboardAppliedFilter[]
  ) => {
    fetchSegmentAnalysis(
      SegmentDimension.CATEGORY,
      SegmentAnalysisEnum.CATEGORY,
      undefined,
      appliedFiltersData
    );
    fetchSegmentAnalysis(
      SegmentDimension.STATE,
      SegmentAnalysisEnum.STATE,
      undefined,
      appliedFiltersData
    );
    fetchSegmentAnalysis(
      SegmentDimension.CUSTOMER,
      SegmentAnalysisEnum.CUSTOMER,
      undefined,
      appliedFiltersData
    );
  };
  const {
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    isListLoading,
  } = useFilters({
    filterType: DashboardFilterTypeEnum.SEGMENET_ANALYSIS,
    fetchBusinessReports: fetchSegmentAnalysisData,
  });

  useEffect(() => {
    if (appliedFiltersData?.length > 0) {
      setFiltersEdit(true);
    } else {
      setFiltersEdit(false);
    }
  }, [appliedFiltersData]);

  useEffect(() => {
    fetchSegmentAnalysisData();
  }, [
    compare,
    dateRange?.endDate?.toString(),
    dateRange?.startDate?.toString(),
    transactionType,
    workspaceId,
  ]);

  const segmentAnalysisData = [
    {
      segmentDimention: SegmentDimension.CATEGORY,
      data:
        productCategoryLinesResponse?.data?.length > 0
          ? productCategoryLinesResponse?.data
          : productLinesResponse?.data,
      isLoading:
        productCategoryLinesResponse?.isLoading ||
        productLinesResponse?.isLoading,
      isError: productCategoryLinesResponse?.isError,
      defaultDrillDown,
      setDefaultDrillDown,
      appliedDrilldownDataByLevel,
    },
    {
      segmentDimention: SegmentDimension.STATE,
      data:
        !stateDistrictResponse?.data?.length ||
        stateDistrictResponse?.data?.length > 1 ||
        appliedFiltersData?.length > 0
          ? stateDistrictResponse?.data
          : fetchDistrictLinesResponse?.data,
      isLoading:
        stateDistrictResponse?.isLoading ||
        fetchDistrictLinesResponse?.isLoading,
      isError: stateDistrictResponse?.isError,
      defaultDrillDown: districtLineDrillDown,
      setDefaultDrillDown: setDistrictLineDrillDown,
      initialData: stateDistrictResponse?.data,
      appliedDrilldownDataByLevel,
    },
    {
      segmentDimention: SegmentDimension.CUSTOMER,
      data:
        !customerCategoryResponse?.data?.length ||
        customerCategoryResponse?.data?.length > 1 ||
        appliedFiltersData?.length > 0
          ? customerCategoryResponse?.data
          : fetchCustomerLinesResponse?.data,
      isLoading:
        customerCategoryResponse?.isLoading ||
        fetchCustomerLinesResponse?.isLoading,
      isError: customerCategoryResponse?.isError,
      defaultDrillDown: customerLineDrillDown,
      setDefaultDrillDown: setCustomerLineDrillDown,
      initialData: customerCategoryResponse?.data,
      appliedDrilldownDataByLevel,
    },
  ];
  useEffect(() => {
    if (
      !productCategoryLinesResponse?.isLoading &&
      productCategoryLinesResponse?.isSuccess
    ) {
      if (productCategoryLinesResponse?.data?.length === 0) {
        fetchProducts();
        setAppliedDrilldownDataByLevel((prev) => {
          return {
            ...prev,
            [SegmentDimension.CATEGORY]: {
              ...prev[SegmentDimension.CATEGORY],
              1: {
                id: SegmentDimension.CATEGORY,
                name: SegmentDimension.CATEGORY,
                value: '0',
              },
            },
          };
        });
      } else if (
        productCategoryLinesResponse?.data?.length === 1 &&
        appliedFiltersData?.length === 0
      ) {
        fetchProducts(productCategoryLinesResponse?.data[0]?.id);
        setAppliedDrilldownDataByLevel((prev) => {
          return {
            ...prev,
            [SegmentDimension.CATEGORY]: {
              ...prev[SegmentDimension.CATEGORY],
              1: {
                id: productCategoryLinesResponse?.data[0]?.id,
                name: productCategoryLinesResponse?.data[0]?.name,
                value: productCategoryLinesResponse?.data[0]?.currPercent,
              },
            },
          };
        });
      }
    }
  }, [productCategoryLinesResponse, appliedFiltersData]);
  useEffect(() => {
    if (!stateDistrictResponse?.isLoading && stateDistrictResponse?.isSuccess) {
      if (
        stateDistrictResponse?.data?.length === 1 &&
        appliedFiltersData?.length === 0
      ) {
        fetchDistrict(stateDistrictResponse?.data[0]?.id);
        setAppliedDrilldownDataByLevel((prev) => {
          return {
            ...prev,
            [SegmentDimension.STATE]: {
              ...prev[SegmentDimension.STATE],
              1: {
                id: stateDistrictResponse?.data[0]?.id,
                name: stateDistrictResponse?.data[0]?.name,
                value: stateDistrictResponse?.data[0]?.currPercent,
              },
            },
          };
        });
      }
    }
  }, [stateDistrictResponse, appliedFiltersData]);
  useEffect(() => {
    if (
      !customerCategoryResponse?.isLoading &&
      customerCategoryResponse?.isSuccess
    ) {
      if (
        customerCategoryResponse?.data?.length === 1 &&
        appliedFiltersData?.length === 0
      ) {
        fetchCustomer(customerCategoryResponse?.data[0]?.id);
        setAppliedDrilldownDataByLevel((prev) => {
          return {
            ...prev,
            [SegmentDimension.CATEGORY]: {
              ...prev[SegmentDimension.CATEGORY],
              1: {
                id: customerCategoryResponse?.data[0]?.id,
                name: customerCategoryResponse?.data[0]?.name,
                value: customerCategoryResponse?.data[0]?.currPercent,
              },
            },
          };
        });
      }
    }
  }, [customerCategoryResponse, appliedFiltersData]);
  return {
    fetchSegmentAnalysis,
    segmentAnalysisData,
    metric,
    setMetric,
    setComboView,
    comboView,
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    isFilterOptionsLoading: isListLoading,
    setDefaultDrillDown,
    appliedDrilldownDataByLevel,
    setTransactionType,
    transactionType,
    dropDownOptions,
  };
};
