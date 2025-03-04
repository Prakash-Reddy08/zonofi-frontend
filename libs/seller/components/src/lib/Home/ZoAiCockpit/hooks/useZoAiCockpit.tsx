import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetKpiListQuery,
  useModifyKpisMutation,
  useGetKpiDetailsMutation,
  KpiDetailsResponse,
  DashboardFilterTypeEnum,
} from '@zonofi/seller-rtk-store';
import { SelectedDateRange } from '@zonofi/shared';
import moment from 'moment';
import { useFilters } from '../../CompanyHome/hooks/useFilters';

interface ZoAiCockpitHookProps {
  selectedDate: SelectedDateRange;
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
  const [openManageCockpit, setOpenManageCockpit] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const kpiDropdownRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState<boolean>(false);
  const {
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    isListLoading,
  } = useFilters({ filterType: DashboardFilterTypeEnum.ZOAI_COCKPIT });

  const onToggleFilter = () => {
    if (appliedFiltersData?.length === 0) {
      setFiltersEdit(!filtersEdit);
    }
  };

  const handleKpiClick = (event) => {
    setOpen(true);
    setAnchorEl(event.currentTarget);
  };

  const handleKpiClose = () => {
    setOpen(false);
    setAnchorEl(null);
  };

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

  const isLoading = useMemo(() => {
    return kpiListResponse?.isLoading || kpiDetailsResponse?.isLoading;
  }, [kpiListResponse, kpiDetailsResponse]);

  const fetchKpiListApi = useCallback(() => {
    fetchKpiList({
      sellerWorkspaceId: workspaceId,
    });
  }, [workspaceId, fetchKpiList]);

  useEffect(() => {
    fetchKpiListApi();
  }, [fetchKpiListApi]);

  useEffect(() => {
    if (modifyKpiResponse?.isSuccess) {
      fetchKpiListApi();
    }
  }, [fetchKpiListApi, modifyKpiResponse]);

  useEffect(() => {
    const fetchData = async () => {
      let filteredData = {};
      appliedFiltersData
        ?.filter((x) => x?.options?.length > 0)
        ?.forEach((y) => {
          filteredData = {
            ...filteredData,
            [y?.name]: y?.options?.map((x) => x?.id),
          };
        });

      if (kpiListResponse?.isSuccess) {
        const getKpiDetails = async (kpiId: string) => {
          return await fetchKpiDetails({
            sellerWorkspaceId: workspaceId,
            body: {
              kpi_id: kpiId,
              startDate: moment(selectedDate?.range().startDate)
                .format('YYYY-MM-DD')
                .toString(),
              endDate: moment(selectedDate?.range().endDate)
                .format('YYYY-MM-DD')
                .toString(),
              isCompare: compare,
              filters: {
                ...filteredData,
              },
            },
          })
            .unwrap()
            .catch((e) => undefined);
        };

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

        const hexToRgba = (hexColor) => {
          hexColor = hexColor?.replace('#', '');

          const r = parseInt(hexColor?.substring(0, 2), 16);
          const g = parseInt(hexColor?.substring(2, 4), 16);
          const b = parseInt(hexColor?.substring(4, 6), 16);
          const o = 0.5;

          return `rgba(${r}, ${g}, ${b},${o})`;
        };

        const kpiListData: Promise<any>[] = kpiListResponse?.data
          ?.filter((y) => y?.pinned)
          ?.map(async (x, index) => {
            const data = await getKpiDetails(x?.kpi_id);
            return {
              ...data,
              color_code: hexToRgba(colorCodes?.[index % colorCodes.length]),
              isAbs: data?.comparision_percent
                ? data?.comparision_percent < 0
                : false,
            };
          });

        const resolvedData = await Promise.all(kpiListData);
        setKpiDetailsData(resolvedData.slice(0, 8));
      }
    };

    fetchData();
  }, [
    kpiListResponse,
    selectedDate,
    appliedFiltersData,
    compare,
    fetchKpiDetails,
    workspaceId,
  ]);

  useEffect(() => {
    if (appliedFiltersData?.length > 0) {
      setFiltersEdit(true);
    } else {
      setFiltersEdit(false);
    }
  }, [appliedFiltersData]);

  useEffect(() => {
    fetchKpiListApi();
  }, []);

  useEffect(() => {
    if (modifyKpiResponse?.isSuccess) {
      fetchKpiListApi();
    }
  }, [modifyKpiResponse]);

  return {
    anchorEl,
    kpiDropdownRef,
    open,
    kpiDetailsList: kpiDetailsData,
    kpiList: kpiListResponse?.data,
    modifyKpiList,
    isKpiLoading: isLoading,
    handleKpiClick,
    handleKpiClose,
    setOpenManageCockpit,
    openManageCockpit,
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    onToggleFilter,
    isFilterOptionsLoading: isListLoading,
  };
};
