import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import {
  dispatch,
  CampaignItem,
  useAppSelector,
  getWorkspaceId,
  removeSelectedIds,
  getAppliedFilters,
  ListInputItemOptions,
  getSelectedFilterIds,
  updateCampaignsProductData,
  useGetAllCampaignsMutation,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { SVGS } from '../../../assets';
import { usePagination } from '../../../helpers';
import { DateRangeInString } from '../../../types';
import { useGetIsUserPermitted } from '../../../hooks';
import { colors, globalStyles } from '../../../styles';
import { CampaignItemView } from './campaign-item-view';
import { useFocusEffect } from '@react-navigation/native';
import { EmptyStateView, ListShimmerLoader } from '../../../common';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  InitialSortValues,
  Strings,
} from '../../../constants';
import { CampaignListEmptyComponent } from './campaign-list-empty-component';

interface SendCampaignListProps {
  onCreateCampaign?: () => void;
  onCampaignItemPress: (item: CampaignItem) => void;
  showRowMetrics?: boolean;
  showCreateCampaign?: boolean;
  showTargetCount?: boolean;
  dateRange?: DateRangeInString;
  setDatesChanged?: (val: boolean) => void;
  datesChanged?: boolean;
  customerId?: string;
  showFullMetrics?: boolean;
}

export const SendCampaignList: React.FC<SendCampaignListProps> = (props) => {
  const {
    onCreateCampaign = () => {},
    onCampaignItemPress = () => {},
    showRowMetrics = false,
    showCreateCampaign = false,
    showTargetCount = true,
    dateRange,
    datesChanged,
    setDatesChanged,
    customerId = '',
    showFullMetrics = false,
  } = props;

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount) ?? {};
  const workspaceId = useAppSelector(getWorkspaceId) ?? '';
  const appliedFilters = useAppSelector(getAppliedFilters);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaigns, campaignsResponse] = useGetAllCampaignsMutation();

  const [campaignData, setCampaignData] = useState<CampaignItem[]>([]);
  const campaignWrite = useGetIsUserPermitted(['campaign_write']);

  const status = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.promotionsbyStatus
  );
  const imagePreview = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.promotionsbyMode
  );
  const type = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.promotionsbyType
  );

  useEffect(() => {
    resetPageNo();
    return () => {
      dispatch(updateCampaignsProductData([]));
      dispatch(removeSelectedIds());
    };
  }, [datesChanged, appliedFilters]);

  const sortField = useMemo(() => {
    if (appliedFilters?.sortField?.field === '') {
      return InitialSortValues.initialCampaignSort;
    }
    return appliedFilters?.sortField;
  }, [appliedFilters?.sortField]);

  useFocusEffect(
    useCallback(() => {
      fetchCampaigns({
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        params: {
          pageNo: pageNo,
          pageSize: 20,
          sort: sortField?.field,
          order: sortField?.direction,
          ...(datesChanged
            ? {
                startDate: `${moment(dateRange?.startDate).format(
                  'YYYY-MM-DD'
                )} 00:00:00`,
                endDate: `${moment(dateRange?.endDate).format(
                  'YYYY-MM-DD'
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
      setDatesChanged?.(false);
    }, [
      workspaceId,
      pageNo,
      dateRange?.startDate,
      dateRange?.endDate,
      datesChanged,
      appliedFilters,
    ])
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
        height={ACTUAL_HEIGHT * 0.12}
        width={ACTUAL_WIDTH * 0.9}
      />
    );
  }

  return (
    <>
      <FlatList
        data={campaignData}
        renderItem={({ item, index }) => (
          <CampaignItemView
            item={item}
            index={index}
            onCampaignItemPress={onCampaignItemPress}
            showRowMetrics={showRowMetrics}
            showTargetCount={showTargetCount}
            showFullMetrics={showFullMetrics}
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
              size={'large'}
              color={colors['lightTheme'].black}
            />
          ) : null
        }
      />
    </>
  );
};
