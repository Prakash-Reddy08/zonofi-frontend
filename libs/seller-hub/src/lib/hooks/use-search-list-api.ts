import {
  DateRangeState,
  getSellerWorkspaceId,
  OrderSearchParameter,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { mapValues } from 'lodash';
import moment from 'moment';
import React, { useState, useMemo, useEffect, useCallback } from 'react';

interface ApiConfig<T = any> {
  api: (params: T) => any;
  searchKeyMinLen: number;
  buildParams: (value: string, ...args: any[]) => T;
}

export const useSearchListApi = (
  searchParmeter: OrderSearchParameter,
  fetchOrderSearchApi,
  getCustomerSearchApi,
  getTeamMemberSearchApi
  // fetchProductSearchApi
) => {
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const searchListParamIdToApiMap: Record<string, ApiConfig> = {
    customerId: {
      api: getCustomerSearchApi,
      searchKeyMinLen: 2,
      buildParams: (value, workspaceId) => ({
        workspaceId,
        searchKey: value,
        includeCustomerGroupAssignments: 1,
        includeWorkspaceMembers: 1,
        includeTeamCustomersMapping: true,
      }),
    },
    searchKeyword: {
      api: () => {} /*fetchOrderSearchApi*/,
      searchKeyMinLen: 3,
      buildParams: (value, workspaceId, appliedDateRange) => ({
        params: { workspaceId: workspaceId },
        body: {
          workspaceId: sellerWorkspaceId,
          customerId: '',
          skip: 1,
          sortBy: 'orderPlacedAt',
          sortDirection: 'DESC',
          includeSummary: true,
          includeInvoice: true,
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
          includeStatus: true,
          startDate: moment(appliedDateRange?.startDate)
            .startOf('day')
            .format(),
          endDate: moment(appliedDateRange?.endDate)
            .add(1, 'days')
            .startOf('day')
            .format(),
          pageNo: 1,
          pageSize: 40,
          searchKeyword: value,
        },
      }),
    },
    userId: {
      api: getTeamMemberSearchApi,
      searchKeyMinLen: 2,
      buildParams: (value, workspaceId, searchKey) => ({
        workspaceId,
        sellerWorkspaceId: workspaceId,
        includeInactive: true,
        includePendingInvites: true,
        includeTeamCustomersMapping: true,
        searchKey: value,
      }),
    },
    productVariantId: {
      api: () => {} /*fetchProductSearchApi*/,
      searchKeyMinLen: 3,
      buildParams: (value, workspaceId) => ({ workspaceId, variantId: value }),
    },
  };

  const fetchSearchListApi = ({
    paramId,
    value,
    appliedDateRange = {},
  }: {
    paramId: string;
    value: string;
    appliedDateRange?: any;
  }) => {
    const config = searchListParamIdToApiMap[paramId];

    if (!config) {
      throw new Error(`No API configuration found for paramId: ${paramId}`);
    }

    const params = config.buildParams(
      value,
      sellerWorkspaceId,
      appliedDateRange
    );
    return (
      config.searchKeyMinLen <= value.length && config.api(params).unwrap()
    );
  };

  return {
    searchListParamIdToApiMap,
    fetchSearchListApi,
  };
};
