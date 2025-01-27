import {
  FetchSchemesParams,
  FetchSchemesSearchParams,
  getSelectedPrincipalAccount,
  useAppSelector,
  getMobileAppliedFilterByScreen,
  MobileSiftScreen,
  getWorkspaceId,
  useGetLoggedInUserType,
  Scheme,
  ListFilterKeys,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { getSelectedMobileFilterIds } from '../smart-filter';

interface useGetSchemesListProps {
  fetchSchemes: (
    options: FetchSchemesParams | FetchSchemesSearchParams
  ) => void;
  fetchSchemesResponse: any;
  pageNo: number;
  resetPageNo: () => void;
  searchKey?: string;
  isSearchPaginated?: boolean;
}
export const useGetSchemesList = ({
  fetchSchemes,
  fetchSchemesResponse,
  pageNo,
  resetPageNo,
  searchKey = '',
  isSearchPaginated = false,
}: useGetSchemesListProps) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters =
    useAppSelector(getMobileAppliedFilterByScreen(MobileSiftScreen.SCHEMES)) ||
    {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const loggedInUserType = useGetLoggedInUserType();
  const isSalesOrPrincipal = loggedInUserType !== 'distributor';
  const selectedSortField = appliedFilters?.sortFilter;
  const pageSize = 20;
  const [schemesData, setSchemesData] = useState<Scheme[]>([]);

  const getData = (
    filter: {
      promotionType: string;
      status: string;
    },
    divisionFilter: string[],
    cfaFilter: string[],
    startDate?: Date,
    endDate?: Date
  ) => {
    if (selectedSortField?.field === 'freeQty') {
      filter.promotionType = 'buy_x_get_y_free';
    } else if (selectedSortField?.field === 'discount') {
      filter.promotionType = 'product_discount';
    }
    fetchSchemes({
      principalWorkspaceId: isSalesOrPrincipal
        ? workspaceId
        : selectedPrincipal?.principalWorkspaceId || '',
      params: {
        customerId: selectedPrincipal?.inviteId || '',
        pageNo: pageNo,
        pageSize: pageSize || 0,
        skuCode: '',
        sortDirection: selectedSortField?.field
          ? selectedSortField?.direction
          : '',
        sortBy: selectedSortField?.field || '',
        startDate: moment(startDate?.toString()).format('YYYY-MM-DD'),
        endDate: moment(endDate?.toString()).format('YYYY-MM-DD'),
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
        body: {
          cfaFilter: cfaFilter,
          divisionFilter: divisionFilter,
        },
        ...filter,
      },
    });
  };

  const getSelectedIds = (key: ListFilterKeys): string[] => {
    const values = getSelectedMobileFilterIds(appliedFilters, key);
    return values;
  };

  const applySchemeFilters = () => {
    const { dateRange } = appliedFilters || {};
    const startDate = dateRange
      ? dateRange?.startDate
      : moment().subtract(30, 'days').toDate();
    const endDate = dateRange ? dateRange?.endDate : moment().toDate();

    const selectedDivisions = getSelectedIds(ListFilterKeys.Divisions);
    const selectedCFAs = getSelectedIds(ListFilterKeys.Cfa);
    const selectedStatus = getSelectedIds(ListFilterKeys.SchemeStatus)[0];
    const selectedSchemeType = getSelectedIds(ListFilterKeys.SchemeType)[0];

    const filterResult = {
      status: selectedStatus,
      promotionType: selectedSchemeType,
    };

    getData(
      filterResult,
      selectedDivisions,
      selectedCFAs || [],
      startDate,
      endDate
    );
  };

  const getSearchedSchemes = (searchKey: string) => {
    fetchSchemes({
      principalWorkspaceId:
        selectedPrincipal?.principalWorkspaceId || workspaceId,
      params: {
        pageNo: pageNo,
        pageSize: 20,
        searchKey: searchKey || '',
      },
    });
  };

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo && resetPageNo();
    }
  }, [appliedFilters]);

  useEffect(() => {
    if (searchKey === '') {
      applySchemeFilters();
    } else {
      getSearchedSchemes(searchKey);
    }
  }, [pageNo, selectedSortField, searchKey, appliedFilters]);

  useEffect(() => {
    if (searchKey && isSearchPaginated) resetPageNo();
  }, [searchKey]);

  useEffect(() => {
    if (fetchSchemesResponse?.data && fetchSchemesResponse?.data?.promotions) {
      setSchemesData(fetchSchemesResponse?.data?.promotions);
    }
  }, [fetchSchemesResponse]);

  return {
    schemesData,
    totalSchemes: fetchSchemesResponse?.data?.totalRecords,
  };
};
