import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView } from 'react-native';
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
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import { isEmpty, throttle, uniqBy } from 'lodash';
import moment from 'moment';
import { usePagination } from '../../../helpers';
import { ACTUAL_WIDTH } from '../../../constants';
import { CampaignCustomerWithStat } from '../../../types';

export const useCampaignCustomersStats = (campaignId: string) => {
  const headerScrollRef = useRef<ScrollView>(null);
  const rowScrollRefs = useRef<Map<string, ScrollView>>(new Map());

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGN_CUSTOMERS_STATS)
  );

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

      setCampaignCustomers((prev) =>
        uniqBy([...prev, ...mappedCustomers], 'id')
      );
    }
  }, [campaignAttemptResponse, pageNo, config]);

  useEffect(() => {
    paginate(
      campaignAttemptResponse,
      campaignAttemptResponse?.data?.data?.attempts?.customers,
      () => {}
    );
  }, [campaignAttemptResponse]);

  const syncScroll = useCallback(
    throttle((x: number, source: 'header' | string) => {
      const headerContentWidth = ACTUAL_WIDTH * 0.18 * 4;
      const rowContentWidth = ACTUAL_WIDTH * 0.14 * 4 + 2 * 26;
      const visibleWidth = ACTUAL_WIDTH * 0.5;

      const headerMaxX = Math.max(
        0,
        headerContentWidth - (ACTUAL_WIDTH - visibleWidth)
      );
      const rowMaxX = Math.max(
        0,
        rowContentWidth - (ACTUAL_WIDTH - visibleWidth)
      );

      if (source === 'header') {
        const ratio = headerMaxX > 0 ? x / headerMaxX : 0;
        const mappedX = ratio * rowMaxX;

        rowScrollRefs.current.forEach((ref) => {
          ref?.scrollTo({ x: mappedX, animated: false });
        });
      } else {
        const ratio = rowMaxX > 0 ? x / rowMaxX : 0;
        const mappedX = ratio * headerMaxX;

        headerScrollRef.current?.scrollTo({ x: mappedX, animated: false });
        rowScrollRefs.current.forEach((ref, key) => {
          if (key !== source) {
            ref?.scrollTo({ x, animated: false });
          }
        });
      }
    }, 30),
    []
  );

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

  return {
    headerScrollRef,
    rowScrollRefs,
    campaignCustomers,
    formattedAttempts,
    attemptId,
    setAttemptId,
    syncScroll,
    handleEndReached,
    resetPageNo,
    setCampaignCustomers,
    loading: pageNo === 1 && config.loading,
    pageLoading: pageNo !== 1 && config.paginatedLoading,
  };
};
