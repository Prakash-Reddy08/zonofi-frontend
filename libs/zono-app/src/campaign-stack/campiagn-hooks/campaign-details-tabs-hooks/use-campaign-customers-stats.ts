import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
  useLazyGetCampaignAttemptsQuery,
  getMobileAppliedFilterByScreen,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  getSearchKey,
  dispatch,
  clearMobileAppliedFiltersByScreen,
  CampaignAttemptCustomer,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import { isEmpty, uniqBy } from 'lodash';
import moment from 'moment';
import { usePagination } from '../../../helpers';
import { CampaignCustomerWithStat } from '../../../types';
import { useGetCampaignDetailsApi } from '../use-get-campaign-details-api';

export const useCampaignCustomersStats = (campaignId: string) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGN_CUSTOMERS_STATS)
  );
  const { isCTWAEnabled } = useGetCampaignDetailsApi(campaignId);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaignAttempt, campaignAttemptResponse] =
    useLazyGetCampaignAttemptsQuery();

  const [attemptId, setAttemptId] = useState<string>('');
  const [formattedAttempts, setFormattedAttempts] = useState<
    { label: string; value: string }[]
  >([]);
  const [campaignCustomers, setCampaignCustomers] = useState<
    CampaignCustomerWithStat[]
  >([]);
  const [campaignCTWAData, setCampaignTWAData] = useState<
    CampaignAttemptCustomer[]
  >([]);

  useEffect(() => {
    resetPageNo();
    setCampaignCustomers([]);
  }, [searchKey]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        resetPageNo();
        setCampaignCustomers([]);
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_CUSTOMERS_STATS,
          })
        );
      };
    }, [])
  );

  useEffect(() => {
    if (!campaignId) return;

    const campaignStatus =
      appliedFilters?.listFilter?.[ListFilterKeys.CampaignStatus] || [];

    fetchCampaignAttempt({
      campaignId,
      workspaceId,
      sellerWorkspaceId,
      pageNo,
      pageSize: 20,
      ...(campaignStatus?.length > 0
        ? { campaignStatusList: [campaignStatus[0]?.id] }
        : {}),
      ...(attemptId ? { attemptId } : {}),
    });
  }, [pageNo, campaignId, attemptId, appliedFilters]);

  /** Format attempts for dropdown */
  useEffect(() => {
    if (
      campaignAttemptResponse?.isSuccess &&
      campaignAttemptResponse?.data?.data?.attemptsSummary &&
      formattedAttempts.length === 0
    ) {
      const attempts = campaignAttemptResponse.data.data.attemptsSummary.map(
        (item: { id: string; attemptDate: string }) => {
          const date = moment(item.attemptDate);
          let label = date.format('D MMM, hh:mm A');

          if (date.isSame(moment(), 'day')) {
            label = `${label} - Today`;
          } else if (date.isSame(moment().subtract(1, 'day'), 'day')) {
            label = `${label} - Yesterday`;
          }
          return { label, value: item.id };
        }
      );
      setFormattedAttempts(attempts);
    }
  }, [campaignAttemptResponse, formattedAttempts]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      campaignAttemptResponse?.isSuccess &&
      campaignAttemptResponse?.data?.data?.attempts
    ) {
      const { customers = [] } = campaignAttemptResponse.data.data.attempts;
      if (customers.length === 0) return;

      if (isCTWAEnabled) {
        setCampaignTWAData((prev: any[]) => {
          if (pageNo === 1) return customers;
          return uniqBy([...prev, ...customers], 'conversationId');
        });
      } else {
        const mappedCustomers = customers.map((cust: any) => {
          const stats = [
            { key: 'sent', value: !!cust.stats?.MESSAGE_SENT },
            { key: 'impression', value: !!cust.stats?.MESSAGE_SEEN },
            { key: 'engaged', value: !!cust.stats?.engaged },
            { key: 'ordered', value: !!cust.stats?.orderedCount },
          ];

          return {
            id: cust.id,
            customerInfo: {
              name: cust?.firstName || '-',
              firmName: cust?.firmName || '-',
              code: cust?.customerCode,
            },
            stats,
          };
        });

        setCampaignCustomers((prev) => {
          if (pageNo === 1) return uniqBy(mappedCustomers, 'id');
          return uniqBy([...prev, ...mappedCustomers], 'id');
        });
      }
    }
  }, [campaignAttemptResponse, pageNo, config]);

  useEffect(() => {
    paginate(
      campaignAttemptResponse,
      campaignAttemptResponse?.data?.data?.attempts?.customers,
      () => {}
    );
  }, [campaignAttemptResponse]);

  const handleEndReached = () => {
    const attempts = campaignAttemptResponse?.data?.data?.attempts;
    if (
      attempts &&
      !isEmpty(attempts.customers) &&
      pageNo < attempts.totalPages
    ) {
      nextPage();
    }
  };

  const flatListData = useMemo(
    () => (isCTWAEnabled ? campaignCTWAData : campaignCustomers),
    [isCTWAEnabled, campaignCTWAData, campaignCustomers]
  );

  return {
    formattedAttempts,
    attemptId,
    setAttemptId,
    handleEndReached,
    resetPageNo,
    setCampaignCustomers,
    loading: pageNo === 1 && config.loading,
    pageLoading: pageNo !== 1 && config.paginatedLoading,
    isCTWAEnabled,
    flatListData,
  };
};
