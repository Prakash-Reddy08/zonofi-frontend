import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  GradientButton,
  ListShimmerLoader,
  SendCampaignList,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  usePagination,
} from '@zonofi/zono-app';
import {
  CampaignItem,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useLazyGetAllCampaignsQuery,
} from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from '../../../navigation';
import { isEmpty } from 'lodash';

export const SendCampaignScreen: React.FC<
  SellerActionStackNavProps<'SendCampaignScreen'>
> = ({ navigation }) => {
  const channel = getCurrentChannel(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { channelName } = channel || {};

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaigns, campaignsResponse] = useLazyGetAllCampaignsQuery();

  const [campaignData, setCampaignData] = useState<CampaignItem[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  useEffect(() => {
    fetchCampaigns({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      params: {
        pageNo: pageNo,
        pageSize: 20,
      },
    });
  }, [workspaceId, selectedPrincipal, pageNo]);

  useEffect(() => {
    resetPageNo();
  }, []);

  useEffect(() => {
    paginate(campaignsResponse, campaignsResponse.data?.data, () => {});
  }, [campaignsResponse]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !campaignsResponse.isFetching &&
      campaignsResponse.data?.data
    ) {
      const currentPageNo = campaignsResponse?.originalArgs?.params?.pageNo;

      setCampaignData((prevData) => {
        if (currentPageNo === 1) {
          return campaignsResponse.data?.data ?? [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...(campaignsResponse.data?.data ?? [])];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [campaignsResponse, config]);

  const handleEndReached = () => {
    if (!isEmpty(campaignsResponse.data?.data)) {
      nextPage();
    }
  };

  const onCreateNewCampaign = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CREATE_NEW_CAMPAIGN__SCREEN);
  };

  const onCampaignItemPress = (item: CampaignItem) => {
    navigation.navigate(ZONOAPPROUTES.CREATE_NEW_CAMPAIGN__SCREEN, {
      id: item?.id,
    });
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.SEND_CAMPAIGN}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />
      {pageNo === 1 && config.loading ? (
        <ListShimmerLoader
          paddingTop={10}
          height={ACTUAL_HEIGHT * 0.12}
          width={ACTUAL_WIDTH * 0.9}
        />
      ) : (
        <SendCampaignList
          data={campaignData ?? []}
          onCreateCampaign={onCreateNewCampaign}
          onCampaignItemPress={onCampaignItemPress}
          handleEndReached={handleEndReached}
          paginatedLoading={config.paginatedLoading}
        />
      )}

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
    </View>
  );
};
