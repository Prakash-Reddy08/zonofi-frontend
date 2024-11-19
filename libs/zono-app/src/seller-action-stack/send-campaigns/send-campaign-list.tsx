import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  CampaignItem,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  removeSelectedIds,
  updateCampaignsProductData,
  useAppSelector,
  useLazyGetAllCampaignsQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { usePagination } from '../../helpers';
import { GradientButton, ListShimmerLoader } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { CampaignItemView } from './campaign-item-view';
import { colors, globalStyles } from '../../styles';
import { CampaignListEmptyComponent } from './campaign-list-empty-component';

interface SendCampaignListProps {
  onCreateCampaign: () => void;
  onCampaignItemPress: (item: CampaignItem) => void;
  onCreateNewCampaign: () => void;
}

export const SendCampaignList: React.FC<SendCampaignListProps> = (props) => {
  const {
    onCreateCampaign = () => {},
    onCampaignItemPress = () => {},
    onCreateNewCampaign = () => {},
  } = props;

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaigns, campaignsResponse] = useLazyGetAllCampaignsQuery();

  const [campaignData, setCampaignData] = useState<CampaignItem[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);
  const [isFetchingPage, setIsFetchingPage] = useState<boolean>(false);

  useEffect(() => {
    resetPageNo();
    return () => {
      dispatch(updateCampaignsProductData([]));
      dispatch(removeSelectedIds());
    };
  }, []);

  useEffect(() => {
    if (pageNo !== lastPageNo && !isFetchingPage) {
      setIsFetchingPage(true);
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
      }).then(() => setIsFetchingPage(false));
    }
  }, [pageNo]);

  useEffect(() => {
    paginate(campaignsResponse, campaignsResponse.data?.data, () => {});
  }, [campaignsResponse]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !campaignsResponse.isFetching &&
      campaignsResponse?.data?.data
    ) {
      const currentPageNo = campaignsResponse?.originalArgs?.params?.pageNo;

      setCampaignData((prevData) => {
        if (currentPageNo === 1) {
          return campaignsResponse.data?.data ?? [];
        } else if (currentPageNo !== lastPageNo) {
          return [...prevData, ...(campaignsResponse.data?.data ?? [])];
        } else {
          return prevData;
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [campaignsResponse, config]);

  const handleEndReached = () => {
    if (!isEmpty(campaignsResponse.data?.data) && !isFetchingPage) {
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
          globalStyles.pB100,
          campaignData.length === 0 && { flexGrow: 1 },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <CampaignListEmptyComponent onCreateCampaign={onCreateCampaign} />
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

      {campaignData && campaignData?.length > 0 && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posBottom10,
            globalStyles.posLeft16,
            globalStyles.posRight16,
          ]}
        >
          <GradientButton
            onPress={onCreateNewCampaign}
            text={Strings.NEW_CAMPAIGN}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
            disabled={false}
            isLoading={false}
          />
        </View>
      )}
    </>
  );
};
