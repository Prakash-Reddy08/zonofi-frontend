import React, { useCallback, useEffect, useState } from 'react';
import _ from 'lodash';
import {
  FetchSchemesParams,
  FetchSchemesSearchParams,
  Scheme,
  Schemes,
} from '../model';
import {
  getActivePOOrderLines,
  getPrincipalWorkspaceDetails,
} from '../../orders';
import { useAppSelector } from '../../root';
import {
  StringInputItemOptions,
  getAppliedFilters,
  getPaginationKey,
  getSearchKey,
} from '../../filter';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import { ListInputItemOptions } from '@zonofi/zono-app';
import { SortDirection } from '../../helpers';

interface useGetSchemesListProps {
  fetchSchemes: (
    options: FetchSchemesParams | FetchSchemesSearchParams
  ) => void;
  fetchSchemesResponse: any;
  pageNo: number;
  sortBy: string;
  sortDirection: string;
}
export const useGetSchemesList = ({
  fetchSchemes,
  fetchSchemesResponse,
  pageNo,
  sortBy,
  sortDirection,
}: useGetSchemesListProps) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const pagination = useAppSelector(getPaginationKey);
  const orderLines = useAppSelector(getActivePOOrderLines);

  const [pageSize, setPageSize] = useState(pagination);
  const [schemesData, setSchemesData] = useState<Scheme[]>([]);

  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });

  const getData = (
    filter: {
      promotionType: string;
      status: string;
    },
    divisionFilter: [],
    cfaFilter: [],
    skuCode: string,
    dispatchFilters?: boolean,
    startDate?: Date,
    endDate?: Date
  ) => {
    if (sortBy === 'freeQty') {
      filter.promotionType = 'buy_x_get_y_free';
    } else if (sortBy === 'discount') {
      filter.promotionType = 'product_discount';
    }
    fetchSchemes({
      principalWorkspaceId: selectedPrincipal.sellerId,
      params: {
        pageNo: pageNo,
        pageSize: pageSize || 0,
        skuCode: skuCode,
        sortDirection: sortBy ? sortDirection : '',
        sortBy: sortBy,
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

  const getSelectedIds = (key: ListInputItemOptions) => {
    const listInputItem = appliedFilters?.listInputItem;
    const selectedFilters = listInputItem && Object.entries(listInputItem);
    const found = selectedFilters?.find(([k]) => k === key);
    return found
      ? found[1]
          ?.filter((x: { selected: any }) => x.selected)
          ?.map((x: { id: any }) => x.id)
      : [];
  };

  const setSchemeFilters = () => {
    const { listInputItem, calendarInputItem, stringInputItem } =
      appliedFilters || {};
    const selectedDateFilters = calendarInputItem
      ? Object.values(calendarInputItem).reduce(
          (acc, curr) => acc.concat(curr),
          []
        )
      : [];
    const startDate = selectedDateFilters?.[0]
      ? dateSelectionRange?.startDate
      : moment().subtract(30, 'days').toDate();
    const endDate = selectedDateFilters?.[0]
      ? dateSelectionRange?.endDate
      : moment().toDate();

    const selectedDivisions = getSelectedIds(ListInputItemOptions.divisions);
    const selectedCFAs = getSelectedIds(ListInputItemOptions.cfa);
    const selectedStatus = getSelectedIds(
      ListInputItemOptions.schemeActiveStatus
    );
    const selectedSchemeType = getSelectedIds(ListInputItemOptions.schemeType);

    const filterResult = {
      status: selectedStatus,
      promotionType: selectedSchemeType,
    };

    const skuCode = stringInputItem?.[StringInputItemOptions.skuCode] || '';

    if (
      !listInputItem ||
      (!stringInputItem && !appliedFilters?.[StringInputItemOptions.skuCode])
    ) {
      getData(filterResult, [], [], skuCode, true, startDate, endDate);
    } else {
      getData(
        filterResult,
        selectedDivisions || [],
        selectedCFAs || [],
        skuCode,
        true,
        startDate,
        endDate
      );
    }
  };

  const getSearchedSchemes = () => {
    fetchSchemes({
      principalWorkspaceId: selectedPrincipal.sellerId,
      params: {
        pageNo: pageNo,
        pageSize: 20,
        searchKey: searchKey || '',
      },
    });
  };

  useFocusEffect(
    useCallback(() => {
      setSchemeFilters();
    }, [
      pageNo,
      appliedFilters,
      appliedFilters.listInputItem,
      appliedFilters.stringInputItem,
      appliedFilters.searchInputItem,
      sortBy,
      sortDirection,
    ])
  );

  useEffect(() => {
    if (searchKey !== '') {
      getSearchedSchemes();
    }
  }, [searchKey]);

  useEffect(() => {
    if (fetchSchemesResponse?.data && fetchSchemesResponse?.data?.promotions) {
      setSchemesData(fetchSchemesResponse?.data?.promotions);
    }
  }, [fetchSchemesResponse]);

  return { schemesData };
};
