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
  getAppliedFilters,
  getPaginationKey,
  getSearchKey,
} from '../../filter';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';

interface useGetSchemesListProps {
  fetchSchemes: (
    options: FetchSchemesParams | FetchSchemesSearchParams
  ) => void;
  fetchSchemesResponse: any;
  pageNo: number;
  optionalArgs?: any;
}
export const useGetSchemesList = ({
  fetchSchemes,
  fetchSchemesResponse,
  pageNo,
  optionalArgs,
}: useGetSchemesListProps) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const pagination = useAppSelector(getPaginationKey);
  const orderLines = useAppSelector(getActivePOOrderLines);

  const [pageSize, setPageSize] = useState(pagination);
  const [schemesData, setSchemesData] = useState<Scheme[]>([]);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [skuCode, setSkuCode] = useState('');

  // ToDo - API Cleanup
  const getSchemes = () => {
    const startDate = moment().subtract(30, 'days').toDate();
    const endDate = moment().toDate();
    fetchSchemes({
      principalWorkspaceId:
        selectedPrincipal.sellerId || '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
      params: {
        pageNo: pageNo,
        pageSize: pageSize || 0,
        skuCode: skuCode,
        sortDirection: sortDirection,
        sortBy: sortBy,
        startDate: moment(startDate?.toString()).format('YYYY-MM-DD'),
        endDate: moment(endDate?.toString()).format('YYYY-MM-DD'),
        dispatchFilters: Object.keys([])?.length === 0 ? true : false,
        body: {
          cfaFilter: [],
          divisionFilter: [],
        },
      },
    });
  };

  const getSearchedSchemes = () => {
    fetchSchemes({
      principalWorkspaceId:
        selectedPrincipal.sellerId || '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
      params: {
        pageNo: pageNo,
        pageSize: 20,
        searchKey: searchKey || '',
      },
    });
  };

  useFocusEffect(
    useCallback(() => {
      getSchemes();
    }, [pageNo])
  );

  useFocusEffect(
    useCallback(() => {
      getSearchedSchemes();
    }, [searchKey])
  );

  useEffect(() => {
    if (fetchSchemesResponse?.data && fetchSchemesResponse?.data?.promotions) {
      setSchemesData(fetchSchemesResponse?.data?.promotions);
    }
  }, [fetchSchemesResponse]);

  return { schemesData };
};
