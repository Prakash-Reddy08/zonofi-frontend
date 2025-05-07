import {
  AllContactsData,
  dispatch,
  getMobileAppliedFilterByScreen,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  InputItem,
  ListFilterKeys,
  MobileSiftScreen,
  TrackEventType,
  updatedBuyerSelectedIds,
  updateMobileAppliedFiltersByScreen,
  updateMobileFiltersByScreen,
  useAppSelector,
  useLazyGetCampaignCustomersQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useRef, useState } from 'react';
import { CampaignStatusDataMap } from '../../types';
import { isEmpty, isUndefined } from 'lodash';
import { mapStatusValue } from '../campaign-details';
import { usePagination } from '../../helpers';
import { getSelectedFilterIds } from '../../smart-filter';

interface useCampaignCustomerProps {
  campaignId: string;
  selectedHeaderOptionId: number;
  isPublished?: boolean;
  metricValue?: string;
}

export const useCampaignCustomer = ({
  campaignId = '',
  selectedHeaderOptionId,
  isPublished = false,
  metricValue = '',
}: useCampaignCustomerProps) => {
  const metricProcessedRef = useRef(false);
  const endReachedRef = useRef(false);
  const workspaceId = useAppSelector(getWorkspaceId) ?? {};
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount) ?? {};
  const searchKey = useAppSelector(getSearchKey) ?? '';

  const [campaignCustomerData, setCampaignCustomerData] = useState<
    AllContactsData[]
  >([]);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGN_CUSTOMERS)
  );

  const selectedStatsIds = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.CampaignMetrics
  )[0];

  useEffect(() => {
    resetPageNo();
  }, [searchKey, selectedStatsIds]);

  const fetchCampaignCustomerApiCall = (
    campaignId: string,
    statsToSend?: string
  ) => {
    fetchCampaignCustomer({
      id: campaignId,
      ...(searchKey ? { searchKey } : {}),
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: 20,
      ...(statsToSend ? { stats: statsToSend } : {}),
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    });
  };

  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 0) {
      let statsToSend = selectedStatsIds;

      if (
        selectedStatsIds === 'engaged' ||
        selectedStatsIds === 'engagedCount'
      ) {
        statsToSend = 'ENGAGED';
      } else if (
        selectedStatsIds === 'ordered' ||
        selectedStatsIds === 'orderedCount'
      ) {
        statsToSend = 'ORDERED';
      } else if (selectedStatsIds === 'SENT') {
        statsToSend = 'MESSAGE_SENT';
      } else if (selectedStatsIds === 'IMPRESSIONS') {
        statsToSend = 'MESSAGE_SEEN';
      } else if (selectedStatsIds === 'error') {
        statsToSend = 'ERROR';
      }

      fetchCampaignCustomerApiCall(campaignId, statsToSend);
    }
  }, [campaignId, selectedStatsIds, pageNo, searchKey, selectedHeaderOptionId]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !campaignCustomersResponse.isFetching &&
      campaignCustomersResponse.data?.data?.customers
    ) {
      const currentPageNo = campaignCustomersResponse?.originalArgs?.pageNo;
      const filterData = campaignCustomersResponse.data?.data?.filter ?? [];
      const customers = campaignCustomersResponse.data?.data?.customers ?? [];

      const customerData = customers?.map((customer) => {
        const {
          inviteId,
          customerCode,
          firmName,
          firstName,
          phoneNumber,
          metric,
        } = customer;
        return {
          id: inviteId,
          phone: phoneNumber || '',
          customerDetails: {
            name: firstName || '',
            telephone: phoneNumber || '',
            companyName: firmName || '',
            status: isPublished ? mapStatusValue(metric) : '',
            customerCode: customerCode || '',
            isActive: true,
          },
        };
      });

      setCampaignCustomerData((prevData) => {
        if (currentPageNo === 1) {
          return customerData ?? [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...(customerData ?? [])];
          } else {
            return prevData;
          }
        }
      });

      const customerChipItems: InputItem[] = filterData?.reduce(
        (acc, filterItem) => {
          if (filterItem?.type === 'status') {
            const failedIds: string[] = [];

            filterItem?.options.forEach((option) => {
              if (option.name !== 'MESSAGE_DELIVERED') {
                const mappedStatus =
                  CampaignStatusDataMap[
                    option.name as keyof typeof CampaignStatusDataMap
                  ];
                if (mappedStatus) {
                  acc.push({
                    id: option.name,
                    value: mappedStatus,
                    eventType:
                      `view_customers_${mappedStatus.toLowerCase()}` as TrackEventType,
                    selected: false,
                  });
                } else {
                  failedIds.push(option.name);
                }
              }
            });

            if (failedIds?.length > 0) {
              acc.push({
                id: failedIds.join(','),
                value: 'Failed',
                eventType: TrackEventType.VIEW_CUSTOMERS_FAILED,
                selected: false,
              });
            }
          }
          return acc;
        },
        [] as InputItem[]
      );

      customerChipItems.unshift({
        id: '',
        value: 'All',
        selected: true,
        isDefault: true,
      });

      if (
        !metricProcessedRef.current &&
        metricValue &&
        customerChipItems.length > 0
      ) {
        let updatedFilter = [...customerChipItems];
        updatedFilter = updatedFilter.map((x) => ({
          ...x,
          selected: x.value === metricValue,
        }));
        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_CUSTOMERS,
            filter: {
              listFilter: {
                [ListFilterKeys.CampaignMetrics]: {
                  multiSelect: false,
                  value: updatedFilter,
                },
              },
            },
          })
        );
        dispatch(
          updateMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_CUSTOMERS,
          })
        );
        metricProcessedRef.current = true;
      } else if (
        isEmpty(appliedFilters?.listFilter?.[ListFilterKeys.CampaignMetrics]) ||
        isUndefined(
          appliedFilters?.listFilter?.[ListFilterKeys.CampaignMetrics]
        )
      ) {
        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_CUSTOMERS,
            filter: {
              listFilter: {
                [ListFilterKeys.CampaignMetrics]: {
                  multiSelect: false,
                  value: customerChipItems,
                },
              },
            },
          })
        );
      }
      setLastPageNo(currentPageNo);
    }
  }, [campaignCustomersResponse, metricValue, config]);

  useEffect(() => {
    if (campaignCustomersResponse.isError) {
      setCampaignCustomerData([]);
    }
  }, [campaignCustomersResponse]);

  useEffect(() => {
    paginate(
      campaignCustomersResponse,
      campaignCustomersResponse.data?.data?.customers,
      () => {}
    );
  }, [campaignCustomersResponse]);

  const handleCustomerEndReached = () => {
    if (
      !endReachedRef.current &&
      !isEmpty(campaignCustomersResponse.data?.data?.customers)
    ) {
      nextPage();
    } else {
      endReachedRef.current = true;
    }
  };

  useEffect(() => {
    if (campaignCustomerData.length > 0) {
      const customerDataIds = campaignCustomerData
        .filter((item) => item != null)
        .map((item) => item.id);

      dispatch(
        updatedBuyerSelectedIds({
          id: customerDataIds,
        })
      );
    }
  }, [campaignCustomerData]);

  return {
    campaignCustomerData,
    handleCustomerEndReached,
    pageNo,
    resetCustomerPage: resetPageNo,
    config,
    fetchCampaignCustomerApiCall,
    resetPageNo,
  };
};
