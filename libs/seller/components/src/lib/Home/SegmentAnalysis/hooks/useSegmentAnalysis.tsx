import React, { useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useGetSegmentAnalysisMutation,
  SegmentAnalysisEnum,
  Metric,
  SegmentDimension,
  DashboardFilterTypeEnum,
} from '@zonofi/seller-rtk-store';
import { SelectedReportDate } from '@zonofi/shared';
import moment from 'moment';
import { useFilters } from '../../CompanyHome/hooks/useFilters';

interface SegmentAnalysisHookProps {
  selectedDate: SelectedReportDate;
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
  const [filtersOpen, setFiltersOpen] = useState(false);

  const {
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData
  } = useFilters({
    filterType: DashboardFilterTypeEnum.SEGMENET_ANALYSIS,
  });

  useEffect(() => {
    if (appliedFiltersData?.length > 0) {
      setFiltersOpen(true);
    }
  }, [appliedFiltersData]);

  const commonPayload = {
    sellerWorkspaceId: workspaceId,
    startDate: moment(selectedDate?.dateTime?.startDate)
      .format('YYYY-MM-DD')
      .toString(),
    endDate: moment(selectedDate?.dateTime?.endDate)
      .format('YYYY-MM-DD')
      .toString(),
    compare,
    metric,
  };

  const fetchSegmentAnalysis = (
    segmentDimention: SegmentDimension,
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
      ...commonPayload,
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

  useEffect(() => {
    fetchSegmentAnalysis(
      SegmentDimension.CATEGORY,
      SegmentAnalysisEnum.CATEGORY
    );
    fetchSegmentAnalysis(SegmentDimension.STATE, SegmentAnalysisEnum.STATE);
    fetchSegmentAnalysis(
      SegmentDimension.CUSTOMER,
      SegmentAnalysisEnum.CUSTOMER
    );
  }, [metric, compare, selectedDate, appliedFiltersData]);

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
    filtersOpen,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
  };
};
