import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, RefreshControl } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import {
  dispatch,
  CampaignItem,
  useAppSelector,
  getWorkspaceId,
  removeSelectedIds,
  updateCampaignsProductData,
  useGetAllCampaignsMutation,
  getSelectedPrincipalAccount,
  getMobileAppliedFilterByScreen,
  MobileSiftScreen,
  ListFilterKeys,
  SortDirection,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH, ACTUAL_HEIGHT } from '../../../constants';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { SVGS } from '../../../assets';
import { usePagination } from '../../../helpers';
import { useGetIsUserPermitted } from '../../../hooks';
import { colors, globalStyles } from '../../../styles';
import { CampaignItemView } from './campaign-item-view';
import { useFocusEffect } from '@react-navigation/native';
import { EmptyStateView, ListShimmerLoader } from '../../../common';
import { CampaignListEmptyComponent } from './campaign-list-empty-component';
import { getSelectedFilterIds } from '../../../smart-filter';
import { Strings } from '../../../locales';

interface SendCampaignListProps {
  onCreateCampaign?: () => void;
  onCampaignItemPress: (item: CampaignItem) => void;
  showCreateCampaign?: boolean;
  showTargetCount?: boolean;
  datesChanged?: boolean;
  customerId?: string;
}

export const SendCampaignList: React.FC<SendCampaignListProps> = ({
  onCreateCampaign = () => {},
  onCampaignItemPress = () => {},
  showCreateCampaign = false,
  showTargetCount = true,
  customerId = '',
}) => {
  const [refreshing, setRefreshing] = useState(false);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount) ?? {};
  const workspaceId = useAppSelector(getWorkspaceId) ?? '';
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGNS),
  );

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaigns, campaignsResponse] = useGetAllCampaignsMutation();

  const [campaignData, setCampaignData] = useState<CampaignItem[]>([]);
  const campaignWrite = useGetIsUserPermitted(['campaign_write']);

  const status = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.CampaignStatus,
  );
  const imagePreview = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.CampaignMode,
  );
  const type = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.CampaignType,
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchCampaignsApiCall();
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, [appliedFilters]);

  useEffect(() => {
    resetPageNo();
    return () => {
      dispatch(updateCampaignsProductData([]));
      dispatch(removeSelectedIds());
    };
  }, [appliedFilters]);

  const sortField = useMemo(() => {
    if (appliedFilters?.sortFilter?.field === '') {
      return {
        field: 'createdDate',
        direction: SortDirection.DESCENDING,
      };
    }
    return appliedFilters?.sortFilter;
  }, [appliedFilters?.sortFilter]);

  const dateRange = useMemo(() => {
    const range = appliedFilters?.dateRange;
    if (!customerId && range)
      return {
        startDate: moment(range?.startDate).toISOString(),
        endDate: moment(range?.endDate).toISOString(),
      };
    return {
      startDate: moment().subtract(30, 'days').toISOString(),
      endDate: moment().endOf('day').add(1, 'days').toISOString(),
    };
  }, [appliedFilters?.dateRange, customerId]);

  const fetchCampaignsApiCall = () => {
    fetchCampaigns({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      params: {
        pageNo: pageNo,
        pageSize: 20,
        sort: sortField?.field,
        order: sortField?.direction,
        ...(dateRange?.startDate && dateRange?.endDate
          ? {
              startDate: `${moment(dateRange?.startDate).format(
                'YYYY-MM-DD',
              )} 00:00:00`,
              endDate: `${moment(dateRange?.endDate).format(
                'YYYY-MM-DD',
              )} 23:59:59`,
            }
          : {}),
        ...(customerId ? { customerId } : {}),
      },
      body: {
        ...(status ? { status } : {}),
        ...(imagePreview
          ? { imagePreview }
          : { imagePreview: ['LIST', 'GALLERY'] }),
        ...(type ? { type } : {}),
      },
    });
  };

  useFocusEffect(
    useCallback(() => {
      fetchCampaignsApiCall();
    }, [pageNo, dateRange, appliedFilters]),
  );

  useEffect(() => {
    paginate(campaignsResponse, campaignsResponse.data?.data, () => {});
  }, [campaignsResponse]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      campaignsResponse?.data?.data
    ) {
      setCampaignData((prevData) => {
        if (pageNo === 1) {
          return campaignsResponse.data?.data ?? [];
        } else {
          return [...prevData, ...(campaignsResponse.data?.data ?? [])];
        }
      });
    }
  }, [campaignsResponse, config]);

  const handleEndReached = () => {
    if (!isEmpty(campaignsResponse.data?.data)) {
      nextPage();
    }
  };

  if (pageNo === 1 && config.loading) {
    return (
      <ListShimmerLoader
        paddingTop={10}
        height={ACTUAL_HEIGHT * 0.28}
        width={ACTUAL_WIDTH * 0.9}
      />
    );
  }

  return (
    <FlatList
      data={campaignData}
      renderItem={({ item, index }) => (
        <CampaignItemView
          item={item}
          index={index}
          onCampaignItemPress={onCampaignItemPress}
          showTargetCount={showTargetCount}
        />
      )}
      keyExtractor={(_, index) => `${index}`}
      contentContainerStyle={[
        globalStyles.pT16,
        globalStyles.pB50,
        campaignData.length === 0 && { flexGrow: 1 },
      ]}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={() => {
        if (showCreateCampaign) {
          return (
            <CampaignListEmptyComponent
              onCreateCampaign={onCreateCampaign}
              campaignWrite={campaignWrite}
            />
          );
        } else {
          return (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={Strings.NO_CAMPAIGN_LIST}
            />
          );
        }
      }}
      onEndReachedThreshold={0.5}
      onEndReached={handleEndReached}
      ListFooterComponent={
        config.paginatedLoading ? (
          <ActivityIndicator
            size={'small'}
            color={colors['lightTheme'].black}
          />
        ) : null
      }
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};
