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
} from '@zonofi/seller-rtk-store';
import { SelectedDateRange } from '@zonofi/shared';
import moment from 'moment';
import { useFilters } from '../../CompanyHome/hooks/useFilters';

interface SegmentAnalysisHookProps {
  selectedDate: SelectedDateRange;
  compare: boolean;
}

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
  const workspaceId = useAppSelector(getWorkspaceId);
  const [metric, setMetric] = useState<Metric>(Metric.VALUE);
  const [comboView, setComboView] = useState<boolean>(true);
  const dateRange = useMemo(() => selectedDate.range(), [selectedDate]);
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
  ]);

  const segmentAnalysisData = [
    {
      segmentDimention: SegmentDimension.CATEGORY,
      data: productCategoryLinesResponse?.data,
      isLoading: productCategoryLinesResponse?.isLoading,
      isError: productCategoryLinesResponse?.isError,
    },
    {
      segmentDimention: SegmentDimension.STATE,
      data: stateDistrictResponse?.data,
      isLoading: stateDistrictResponse?.isLoading,
      isError: stateDistrictResponse?.isError,
    },
    {
      segmentDimention: SegmentDimension.CUSTOMER,
      data: customerCategoryResponse?.data,
      isLoading: customerCategoryResponse?.isLoading,
      isError: customerCategoryResponse?.isError,
    },
  ];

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
  };
};
