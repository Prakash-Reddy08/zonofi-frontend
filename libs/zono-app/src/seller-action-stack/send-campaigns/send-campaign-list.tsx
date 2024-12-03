import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  CampaignItem,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  removeSelectedIds,
  updateCampaignsProductData,
  useAppSelector,
  useGetAllCampaignsMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { usePagination } from '../../helpers';
import { ListShimmerLoader } from '../../common';
import { colors, globalStyles } from '../../styles';
import { CampaignItemView } from './campaign-item-view';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { useFocusEffect } from '@react-navigation/native';
import { CampaignListEmptyComponent } from './campaign-list-empty-component';
import { useGetIsUserPermitted } from '../../hooks';

interface SendCampaignListProps {
  onCreateCampaign: () => void;
  onCampaignItemPress: (item: CampaignItem) => void;
}

export const SendCampaignList: React.FC<SendCampaignListProps> = (props) => {
  const { onCreateCampaign = () => {}, onCampaignItemPress = () => {} } = props;

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaigns, campaignsResponse] = useGetAllCampaignsMutation();

  const [campaignData, setCampaignData] = useState<CampaignItem[]>([]);
  const campaignWrite = useGetIsUserPermitted(['campaign_write']);

  useEffect(() => {
    resetPageNo();
    return () => {
      dispatch(updateCampaignsProductData([]));
      dispatch(removeSelectedIds());
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchCampaigns({
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        params: {
          pageNo: pageNo,
          pageSize: 20,
          sort: 'createdDate',
          order: 'DESC',
        },
        body: {
          status: [],
        },
      });
    }, [workspaceId, pageNo])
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
          />
        )}
        keyExtractor={(_, index) => `${index}`}
        contentContainerStyle={[
          globalStyles.pT16,
          globalStyles.pB50,
          campaignData.length === 0 && { flexGrow: 1 },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <CampaignListEmptyComponent onCreateCampaign={onCreateCampaign} campaignWrite={campaignWrite}/>
        )}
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
