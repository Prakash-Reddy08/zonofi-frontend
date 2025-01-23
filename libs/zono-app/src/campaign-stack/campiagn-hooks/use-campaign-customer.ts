import {
  AllContactsData,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  TrackEventType,
  updatedBuyerSelectedIds,
  useAppSelector,
  useLazyGetCampaignCustomersQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useRef, useState } from 'react';
import { CampaignStatusDataMap, ChipItem } from '../../types';
import { isEmpty } from 'lodash';
import { mapStatusValue } from '../campaign-details';
import { usePagination } from '../../helpers';

interface useCampaignCustomerProps {
  campaignId: string;
  selectedHeaderOptionId: number;
  isPublished: boolean;
  metricValue: string;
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
  const [customerStatsFilter, setCustomerStatsFilter] = useState<ChipItem[]>(
    []
  );
  const [selectedStatsIds, setSelectedStatusIds] = useState<string[]>(['']);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();

  useEffect(() => {
    resetPageNo();
  }, [searchKey]);

  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 0) {
      let statsToSend = selectedStatsIds.join(',');

      if (statsToSend === 'engagedCount') {
        statsToSend = 'ENGAGED';
      } else if (statsToSend === 'orderedCount') {
        statsToSend = 'ORDERED';
      }

      fetchCampaignCustomer({
        id: campaignId,
        ...(searchKey ? { searchKey } : {}),
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: 20,
        ...(statsToSend ? { stats: statsToSend } : {}),
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      });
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

      const customerChipItems: ChipItem[] = filterData?.reduce(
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
                  });
                } else {
                  failedIds.push(option.name);
                }
              }
            });

            if (failedIds?.length > 0) {
              acc.push({
                id: failedIds,
                value: 'Failed',
                eventType: TrackEventType.VIEW_CUSTOMERS_FAILED,
              });
            }
          }
          return acc;
        },
        [] as ChipItem[]
      );

      const updatedFilter = [{ id: '', value: 'All' }, ...customerChipItems];
      setCustomerStatsFilter(updatedFilter);

      if (
        !metricProcessedRef.current &&
        metricValue &&
        updatedFilter.length > 0
      ) {
        const matchingChip = updatedFilter.find(
          (chipItem) => chipItem.value === metricValue
        );
        if (matchingChip) {
          setSelectedStatusIds(
            Array.isArray(matchingChip.id) ? matchingChip.id : [matchingChip.id]
          );
        } else {
          setSelectedStatusIds(['']);
        }
        metricProcessedRef.current = true;
      }
      setLastPageNo(currentPageNo);
    }
  }, [campaignCustomersResponse, config]);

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
        .filter((id) => id != null)
        .map((item) => item.id);

      dispatch(updatedBuyerSelectedIds(customerDataIds));
    }
  }, [campaignCustomerData]);

  return {
    campaignCustomerData,
    handleCustomerEndReached,
    customerStatsFilter,
    setSelectedStatusIds,
    selectedStatsIds,
    pageNo,
    resetCustomerPage: resetPageNo,
    config,
  };
};
