import React, { useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useUpdateDashboardFiltersMutation,
  useGetDashboardFiltersMutation,
  useLazyAppliedDashboardFiltersQuery,
  DashboardFilterTypeEnum,
  DashboardFilterEnum,
  DashboardAppliedFilter,
  AppliedDashboardFilters,
  DashboardAppliedFiltersEnum,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { boolean } from 'zod';

interface filtersHookProps {
  filterType: DashboardFilterTypeEnum;
}
interface dashBoardFilterProps {
  data?: DashboardAppliedFilter;
  clearFilter?: boolean;
}

export const useFilters = ({ filterType }: filtersHookProps) => {
  const [fetchAppliedDashboardFilters, appliedDashboardResponse] =
    useLazyAppliedDashboardFiltersQuery();
  const [updateDashboardFilters, updateDashboardFiltersResponse] =
    useUpdateDashboardFiltersMutation();
  const [fetchDashboardFilters, dashboardFiltersResponse] =
    useGetDashboardFiltersMutation();
  const [appliedFiltersData, setAppliedFiltersData] = useState<
    DashboardAppliedFilter[]
  >([]);
  const [filtersEdit, setFiltersEdit] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    if (
      appliedDashboardResponse?.isSuccess &&
      appliedDashboardResponse?.data &&
      !_.isEmpty(appliedDashboardResponse?.data?.data?.filters)
    ) {
      const data = Object.keys(
        appliedDashboardResponse?.data?.data?.filters
      )?.map((x) => ({
        name: x as DashboardAppliedFiltersEnum,
        options: appliedDashboardResponse?.data?.data?.filters[x],
      }));
      setAppliedFiltersData(data);
    } else {
      setAppliedFiltersData([]);
    }
  }, [appliedDashboardResponse]);

  const fetchAppliedFiltersApi = () => {
    fetchAppliedDashboardFilters({
      sellerWorkspaceId: workspaceId,
      type: filterType,
    });
  };
  useEffect(() => {
    fetchAppliedFiltersApi();
  }, []);
  const fetchDashboardFiltersApi = (
    dashboardFilterEnum: DashboardFilterEnum
  ) => {
    const state = appliedDashboardResponse?.data?.data?.filters?.state?.map(
      (x) => x?.id
    );
    const district =
      appliedDashboardResponse?.data?.data?.filters?.district?.map(
        (x) => x?.id
      );
    fetchDashboardFilters({
      sellerWorkspaceId: workspaceId,
      type: dashboardFilterEnum,
      ...(dashboardFilterEnum === DashboardFilterEnum.PINCODE ||
      dashboardFilterEnum === DashboardFilterEnum.DISTRICT
        ? {
            filters: {
              ...(dashboardFilterEnum === DashboardFilterEnum.PINCODE
                ? { district }
                : { state }),
            },
          }
        : {}),
    });
  };

  const updateDashboardFiltersApi = async ({
    data,
    clearFilter,
  }: dashBoardFilterProps) => {
    const isIncluded = appliedFiltersData?.some((x) => x?.name === data?.name);
    let allData: DashboardAppliedFilter[] = [];
    if (isIncluded) {
      allData = appliedFiltersData?.map((item) => {
        if (item.name === data?.name) {
          return {
            ...item,
            options: data.options,
          };
        } else {
          return item;
        }
      });
    } else {
      allData = [...appliedFiltersData, data];
    }
    let filters: AppliedDashboardFilters;
    allData?.forEach((item) => {
      filters = { ...filters, [item?.name]: item?.options };
    });

    let payload = {
      sellerWorkspaceId: workspaceId,
      type: filterType,
      filters: filters,
    };
    if (clearFilter) {
      payload = {
        sellerWorkspaceId: workspaceId,
        type: filterType,
        filters: {},
      };
    }
    await updateDashboardFilters(payload);
  };

  useEffect(() => {
    if (updateDashboardFiltersResponse?.isSuccess) {
      fetchAppliedFiltersApi();
    }
  }, [updateDashboardFiltersResponse]);

  return {
    appliedFiltersData: appliedFiltersData,
    fetchDashboardFiltersApi: fetchDashboardFiltersApi,
    dashboardFiltersData: dashboardFiltersResponse.data?.data,
    updateDashboardFiltersApi: updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
  };
};
