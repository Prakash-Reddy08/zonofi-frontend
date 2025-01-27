import {
  getSelectedPrincipalAccount,
  useAppSelector,
  getMobileAppliedFilterByScreen,
  MobileSiftScreen,
  getWorkspaceId,
  Scheme,
  ListFilterKeys,
  useGetAllSchemesMutation,
  SchemesRequest,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getSelectedMobileFilterIds } from '../smart-filter';
import { usePagination } from '../helpers';
import { isEmpty, isUndefined } from 'lodash';

export const useGetSchemesList = ({ searchKey }: { searchKey?: string }) => {
  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.SCHEMES)
  );
  const pageSize = 20;
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [schemesList, setSchemesList] = useState<Scheme[]>([]);

  const payload: SchemesRequest = useMemo(() => {
    const { sortFilter, dateRange } = appliedFilters || {};
    const promotionType =
      sortFilter?.field === 'freeQty'
        ? 'buy_x_get_y_free'
        : sortFilter?.field === 'discount'
        ? 'product_discount'
        : '';
    const cfaFilter = getSelectedMobileFilterIds(
      appliedFilters,
      ListFilterKeys.Cfa
    );
    const divisionFilter = getSelectedMobileFilterIds(
      appliedFilters,
      ListFilterKeys.Divisions
    );
    const status = getSelectedMobileFilterIds(
      appliedFilters,
      ListFilterKeys.SchemeStatus
    )[0];
    const dispatchFilters = [
      promotionType,
      cfaFilter,
      divisionFilter,
      status,
    ].every((x) => isUndefined(x) || isEmpty(x));

    if (searchKey) {
      return { pageNo, pageSize, searchKey };
    } else {
      return {
        pageNo,
        pageSize,
        skuCode: '',
        sortDirection: sortFilter?.direction || '',
        sortBy: sortFilter?.field || '',
        startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
        endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
        dispatchFilters: dispatchFilters,
        body: {
          cfaFilter,
          divisionFilter,
        },
        promotionType,
        status,
        includeCFA: true,
      };
    }
  }, [pageNo, searchKey, JSON.stringify(appliedFilters)]);

  useEffect(() => {
    fetchSchemes({
      principalWorkspaceId:
        selectedPrincipal?.principalWorkspaceId || workspaceId || '',
      params: payload,
    });
  }, [payload, selectedPrincipal?.principalWorkspaceId, workspaceId]);

  useEffect(() => {
    if (searchKey) resetPageNo();
  }, [searchKey]);

  const handleEndReached = useCallback(() => {
    if (
      !isEmpty(fetchSchemesResponse?.data?.promotions) &&
      fetchSchemesResponse?.data?.promotions.length === pageSize
    ) {
      nextPage();
    }
  }, [fetchSchemesResponse?.data?.promotions, nextPage]);

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo();
    }
  }, [appliedFilters]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      fetchSchemesResponse?.data &&
      fetchSchemesResponse.originalArgs?.params?.pageNo === pageNo
    ) {
      if (pageNo === 1) {
        setSchemesList(fetchSchemesResponse?.data?.promotions);
      } else {
        setSchemesList((prevData) => [
          ...prevData,
          ...(fetchSchemesResponse?.data?.promotions || []),
        ]);
      }
    }
  }, [config.loading, config.paginatedLoading, fetchSchemesResponse, pageNo]);

  useEffect(() => {
    paginate(
      fetchSchemesResponse,
      fetchSchemesResponse?.data?.promotions,
      () => {}
    );
  }, [fetchSchemesResponse]);

  return {
    schemesList,
    resetPageNo,
    isLoading: config.loading && pageNo === 1,
    handleEndReached,
    paginatedLoading: config.paginatedLoading,
    totalSchemes: fetchSchemesResponse.data?.totalRecords,
  };
};
