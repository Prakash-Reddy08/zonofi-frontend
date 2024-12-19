import { useEffect, useState } from 'react';
import {
  CampaignItem,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  RecentSearchTypes,
  useGetAllCampaignsMutation,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import { SearchView } from '../common';
import { ZONOAPPROUTES } from '../constants';
import { CampaignItemView } from '../seller-action-stack';
import { useNavigation } from '@react-navigation/native';

export const PromotionsSearchView: React.FC = () => {
  const navigation = useNavigation();
  const [fetchCampaigns, campaignsResponse] = useGetAllCampaignsMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount) ?? {};
  const workspaceId = useAppSelector(getWorkspaceId) ?? '';
  const searchKey = useAppSelector(getSearchKey);

  const [campaignData, setCampaignData] = useState<CampaignItem[]>([]);

  useEffect(() => {
    if (searchKey && searchKey?.length > 2) {
      fetchCampaigns({
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        params: {
          sort: 'createdDate',
          order: 'DESC',
          searchKeyword: searchKey,
        },
        body: {
          status: [],
        },
      });
    }
  }, [searchKey]);

  useEffect(() => {
    if (campaignsResponse.isSuccess && campaignsResponse.data?.data) {
      setCampaignData(campaignsResponse.data?.data);
    }
  }, [campaignsResponse, searchKey]);

  const onCampaignItemPress = (item: CampaignItem) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
      params: {
        id: item?.id,
        isUserPermitted: false,
      },
    });
  };
  const renderCampaignsCard = (item: CampaignItem, index: number) => (
    <CampaignItemView
      item={item}
      index={index}
      onCampaignItemPress={onCampaignItemPress}
      needHorizontalSpace={false}
      showRowMetrics={true}
      showTargetCount={true}
      showFullMetrics={false}
    />
  );

  return (
    <SearchView<CampaignItem>
      recentSearchType={RecentSearchTypes.CAMPAIGNS}
      searchedResponseItems={campaignData ?? []}
      isLoading={campaignsResponse?.isLoading}
      recordsFound={campaignsResponse?.data?.data?.length}
      searchListElement={renderCampaignsCard}
    />
  );
};
