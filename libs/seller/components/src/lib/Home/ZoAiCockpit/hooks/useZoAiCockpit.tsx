import React, { useEffect, useMemo, useState } from 'react';
import {
  getWorkspaceId,
  getUserData,
  useAppSelector,
  useLazyGetKpiListQuery,
  useModifyKpisMutation,
  useGetKpiDetailsMutation,
  KpiDetailsResponse,
  DashboardFilterTypeEnum,
} from '@zonofi/seller-rtk-store';
import { SelectedReportDate } from '@zonofi/shared';
import moment from 'moment';
import { useFilters } from '../../CompanyHome/hooks/useFilters';

interface ZoAiCockpitHookProps {
  selectedDate: SelectedReportDate;
  compare: boolean;
}

export const useZoAiCockpit = ({
  selectedDate,
  compare,
}: ZoAiCockpitHookProps) => {
  const [fetchKpiList, kpiListResponse] = useLazyGetKpiListQuery();
  const [modifyKpi, modifyKpiResponse] = useModifyKpisMutation();
  const [fetchKpiDetails, kpiDetailsResponse] = useGetKpiDetailsMutation();
  const [kpiDetailsData, setKpiDetailsData] = useState<KpiDetailsResponse[]>(
    []
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const userId = useAppSelector(getUserData).id;
  // const [isLoading, setIsLoading] = useState(false);
  const [openManageCockpit, setOpenManageCockpit] = useState(false);

  const {
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
  } = useFilters({ filterType: DashboardFilterTypeEnum.ZOAI_COCKPIT });

  const fetchKpiListApi = () => {
    // setIsLoading(true);
    fetchKpiList({
      sellerWorkspaceId: workspaceId,
    });
  };

  useEffect(() => {
    fetchKpiListApi();
  }, []);

  useEffect(() => {
    if (modifyKpiResponse?.isSuccess) {
      fetchKpiListApi();
    }
  }, [modifyKpiResponse]);

  const modifyKpiList = (
    kpitList: {
      kpi_id: string;
      position: number;
    }[]
  ) => {
    modifyKpi({
      sellerWorkspaceId: workspaceId,
      body: {
        kpis: kpitList,
      },
    });
  };

  const response = useMemo(async () => {
    const getKpiDetails = async (kpiId: string) => {
      return await fetchKpiDetails({
        sellerWorkspaceId: workspaceId,
        body: {
          kpi_id: kpiId,
          startDate: moment(selectedDate?.dateTime?.startDate)
            .format('YYYY-MM-DD')
            .toString(),
          endDate: moment(selectedDate?.dateTime?.endDate)
            .format('YYYY-MM-DD')
            .toString(),
          isCompare: compare,
        },
      })
        .unwrap()
        .then((x) => {
          return x;
        })
        .catch((e) => undefined);
    };

    const hexToRgba = (hexColor) => {
      hexColor = hexColor?.replace('#', '');

      const r = parseInt(hexColor.substring(0, 2), 16);
      const g = parseInt(hexColor.substring(2, 4), 16);
      const b = parseInt(hexColor.substring(4, 6), 16);
      const o = 0.5;

      return `rgba(${r}, ${g}, ${b},${o})`;
    };

    if (kpiListResponse?.isSuccess && kpiListResponse?.data) {
      const colorCodes = [
        '#FDF7BC',
        '#CDFAE4',
        '#F9D5FE',
        '#DCE2E9',
        '#DBF5F5',
        '#DEE8CA',
        '#F1EFE6',
        '#F5EFCF',
      ];

      const kpiListData: Promise<any>[] = kpiListResponse?.data
        ?.filter((y) => y?.pinned)
        ?.map(async (x) => {
          const data = await getKpiDetails(x?.kpi_id);
          console.log('resolvedData44', data);
          return data;
        });
      const resolvedData = await Promise.all(kpiListData);
      // setIsLoading(false);
      console.log('resolvedData', resolvedData);
      return resolvedData?.map((item, index) => ({
        ...item,
        color_code: hexToRgba(colorCodes?.[index]),
        isAbs: item?.comparision_percent
          ? item?.comparision_percent < 0
          : false,
      }));
    } else {
      if (kpiListResponse?.isError || kpiDetailsResponse?.isError) {
        // setIsLoading(false);
      }
      return [];
    }
  }, [kpiListResponse]);

  const isLoading = useMemo(() => {
    return (
      kpiListResponse?.isLoading ||
      modifyKpiResponse?.isLoading ||
      kpiDetailsResponse?.isLoading
    );
  }, [kpiListResponse, modifyKpiResponse, kpiDetailsResponse]);

  useEffect(() => {
    response.then((resolvedData) => {
      setKpiDetailsData(resolvedData);
    });
  }, [response]);

  return {
    kpiDetailsList: kpiDetailsData,
    kpiList: kpiListResponse?.data,
    modifyKpiList,
    isKpiLoading: isLoading,
    setOpenManageCockpit,
    openManageCockpit,
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
  };
};
