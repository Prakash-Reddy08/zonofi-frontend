import React, { useEffect, useRef, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useUpdateDashboardFiltersMutation,
  DashboardFilterTypeEnum,
  DashboardFilterEnum,
  DashboardAppliedFilter,
  AppliedDashboardFilters,
  DashboardAppliedFiltersEnum,
  useLazyGetAppliedDashboardFiltersQuery,
  useListDashboardFiltersMutation,
} from '@zonofi/seller-rtk-store';
import _, { isNull } from 'lodash';

interface filtersHookProps {
  filterType: DashboardFilterTypeEnum;
  fetchBusinessReports?: (
    appliedFiltersData?: DashboardAppliedFilter[]
  ) => void;
}
interface dashBoardFilterProps {
  data?: DashboardAppliedFilter;
  clearFilter?: boolean;
}

export const useFilters = ({
  filterType,
  fetchBusinessReports,
}: filtersHookProps) => {
  const hasAlreadyFetchedDashboardFilters = useRef<boolean>(false);

  const [listDashboardFiltersAPI, listDashboardFiltersAPIResponse] =
    useListDashboardFiltersMutation();
  const [getAppliedFiltersAPI, getAppliedFiltersAPIResponse] =
    useLazyGetAppliedDashboardFiltersQuery();
  const [updateDashboardFilters, updateDashboardFiltersResponse] =
    useUpdateDashboardFiltersMutation();

  const [appliedFiltersData, setAppliedFiltersData] = useState<
    DashboardAppliedFilter[]
  >([]);
  const [filtersEdit, setFiltersEdit] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);

  const fetchAppliedFiltersApi = () => {
    getAppliedFiltersAPI({
      sellerWorkspaceId: workspaceId,
      type: filterType,
    });
  };

  const fetchDashboardFiltersApi = (
    dashboardFilterEnum: DashboardFilterEnum
  ) => {
    const state = getAppliedFiltersAPIResponse?.data?.data?.filters?.state?.map(
      (x) => x?.id
    );
    const district =
      getAppliedFiltersAPIResponse?.data?.data?.filters?.district?.map(
        (x) => x?.id
      );
    listDashboardFiltersAPI({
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
    const payload = {
      sellerWorkspaceId: workspaceId,
      type: filterType,
      filters: {},
    };
    if (!clearFilter) {
      const isIncluded = appliedFiltersData?.some(
        (x) => x?.name === data?.name
      );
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
      payload.filters = filters;
    }
    hasAlreadyFetchedDashboardFilters.current = true;
    updateDashboardFilters(payload);
  };

  useEffect(() => {
    if (
      !updateDashboardFiltersResponse?.isLoading &&
      updateDashboardFiltersResponse?.isSuccess
    ) {
      fetchAppliedFiltersApi();
    }
  }, [updateDashboardFiltersResponse]);

  useEffect(() => {
    fetchAppliedFiltersApi();
  }, []);

  useEffect(() => {
    if (getAppliedFiltersAPIResponse?.isFetching) return;
    if (
      getAppliedFiltersAPIResponse?.isSuccess &&
      getAppliedFiltersAPIResponse?.data &&
      getAppliedFiltersAPIResponse?.data?.data
    ) {
      console.log('appliedfilter success');
      const appliedFilters = Object.values(
        getAppliedFiltersAPIResponse?.data?.data?.filters
      )?.flat();
      if (appliedFilters?.length !== 0) {
        console.log('case 1');
        const data = Object.keys(
          getAppliedFiltersAPIResponse?.data?.data?.filters
        )?.map((x) => ({
          name: x as DashboardAppliedFiltersEnum,
          options: getAppliedFiltersAPIResponse?.data?.data?.filters[x],
        }));
        setAppliedFiltersData(data);
        const order = ['state', 'district', 'pincode'];
        data.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
        fetchBusinessReports?.(data);
      } else {
        console.log('case 2');
        if (hasAlreadyFetchedDashboardFilters.current) {
          fetchBusinessReports?.([]);
        }
        setAppliedFiltersData([]);
      }
    }
  }, [getAppliedFiltersAPIResponse]);

  if (
    getAppliedFiltersAPIResponse?.originalArgs?.type === 'BS' &&
    getAppliedFiltersAPIResponse?.isSuccess
  ) {
    console.log(
      'getAppliedFiltersAPIResponse?.data?.data?.filters: ',
      getAppliedFiltersAPIResponse?.data?.data?.filters
    );
  }

  return {
    appliedFiltersData: appliedFiltersData,
    fetchDashboardFiltersApi: fetchDashboardFiltersApi,
    dashboardFiltersData: listDashboardFiltersAPIResponse?.data?.data,
    updateDashboardFiltersApi: updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    updateDashboardFiltersResponse,
    isListLoading: listDashboardFiltersAPIResponse?.isLoading,
  };
};
