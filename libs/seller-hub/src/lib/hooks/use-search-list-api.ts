import {
  getSearchKey,
  getSellerWorkspaceId,
  InvoiceRequest,
  useAppSelector,
} from '@zonofi/zono-money-store';
import moment from 'moment';

interface ApiConfig<T = any> {
  api: (params: T) => any;
  searchKeyMinLen: number;
  buildParams: (...args: any[]) => T;
}

export const useSearchListApi = ({
  fetchOrderSearchApi = (params: any) => {},
  fetchCustomerSearchApi = (params: any) => {},
  fetchTeamMemberSearchApi = (params: any) => {},
  fetchProductSearchApi = (params: any) => {},
  fetchInvoiceSearchApi = (params: any) => {},
}: {
  fetchOrderSearchApi?: (params: any) => any;
  fetchCustomerSearchApi?: (params: any) => any;
  fetchTeamMemberSearchApi?: (params: any) => any;
  fetchProductSearchApi?: (params: any) => any;
  fetchInvoiceSearchApi?: (params: any) => any;
}) => {
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);

  const searchListParamIdToApiMap: Record<string, ApiConfig> = {
    customerId: {
      api: fetchCustomerSearchApi,
      searchKeyMinLen: 2,
      buildParams: () => ({
        workspaceId: sellerWorkspaceId,
        searchKey: searchKey,
      }),
    },
    searchKeyword: {
      api: fetchOrderSearchApi,
      searchKeyMinLen: 3,
      buildParams: (appliedDateRange) => ({
        params: { workspaceId: sellerWorkspaceId },
        body: {
          workspaceId: sellerWorkspaceId,
          customerId: '',
          skip: 1,
          sortBy: 'orderPlacedAt',
          sortDirection: 'DESC',
          includeInvoice: true,
          startDate: moment(appliedDateRange?.startDate)
            .startOf('day')
            .format(),
          endDate: moment(appliedDateRange?.endDate)
            .add(1, 'days')
            .startOf('day')
            .format(),
          filterModel: {
            status: [],
          },
          pageNo: 1,
          pageSize: 20,
          searchKeyword: searchKey,
        },
      }),
    },
    userId: {
      api: fetchTeamMemberSearchApi,
      searchKeyMinLen: 2,
      buildParams: () => ({
        workspaceId: sellerWorkspaceId,
        sellerWorkspaceId,
        includeInactive: true,
        includePendingInvites: true,
        includeTeamCustomersMapping: true,
        searchKey: searchKey,
      }),
    },
    invoiceId: {
      api: fetchInvoiceSearchApi,
      searchKeyMinLen: 2,
      buildParams: () =>
        ({
          workspaceId: sellerWorkspaceId,
          searchKey: searchKey,
        } as InvoiceRequest),
    },
    productVariantIds: {
      api: fetchProductSearchApi,
      searchKeyMinLen: 2,
      buildParams: () => ({
        workspaceId: sellerWorkspaceId,
        params: {
          customerId: '',
          pageSize: 20,
        },
        body: {
          searchKey: searchKey,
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
