import React from 'react';
import {
  getSellerWorkspaceId,
  OrderSearchParameter,
  useAppSelector,
} from '@zonofi/zono-money-store';
import moment from 'moment';

interface ApiConfig<T = any> {
  api: (params: T) => any;
  searchKeyMinLen: number;
  buildParams: (value: string, ...args: any[]) => T;
}

export const useSearchListApi = (
  searchParmeter: OrderSearchParameter,
  fetchOrderSearchApi: (params: any) => any,
  getCustomerSearchApi: (params: any) => any,
  getTeamMemberSearchApi: (params: any) => any,
  fetchProductSearchApi: any
) => {
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const searchListParamIdToApiMap: Record<string, ApiConfig> = {
    customerId: {
      api: getCustomerSearchApi,
      searchKeyMinLen: 2,
      buildParams: (value, workspaceId) => ({
        workspaceId,
        searchKey: value,
      }),
    },
    searchKeyword: {
      api: fetchOrderSearchApi,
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
      buildParams: (value, workspaceId) => ({
        workspaceId,
        sellerWorkspaceId: workspaceId,
        includeInactive: true,
        includePendingInvites: true,
        includeTeamCustomersMapping: true,
        searchKey: value,
      }),
    },
    productVariantId: {
      api: fetchProductSearchApi,
      searchKeyMinLen: 3,
      buildParams: (value, workspaceId) => ({
        workspaceId: sellerWorkspaceId,
        params: {
          customerId: '',
          pageSize: 40,
        },
        body: {
          searchKey: value,
        },
      }),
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

    console.log('recieved config : ', config);

    if (!config) {
      throw new Error(`No API configuration found for paramId: ${paramId}`);
    }

    const params = config.buildParams(
      value,
      sellerWorkspaceId,
      appliedDateRange
    );

    console.log(
      'config.searchKeyMinLen <= value.length && config.api(params) : ',
      params,
      config.searchKeyMinLen <= value.length && config.api(params)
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
