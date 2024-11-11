import { useCallback, useEffect, useState } from 'react';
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
import { useFocusEffect } from '@react-navigation/native';

export const SendCampaignScreen: React.FC<
  SellerActionStackNavProps<'SendCampaignScreen'>
> = ({ navigation }) => {
  const channel = getCurrentChannel(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { channelName } = channel || {};

  const [fetchCampaigns, campaignsResponse] = useLazyGetAllCampaignsQuery();

  const [campaignData, setCampaignData] = useState<CampaignItem[]>();

  useFocusEffect(
    useCallback(() => {
      fetchCampaigns({
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      });
    }, [workspaceId, selectedPrincipal])
  );

  useEffect(() => {
    if (!campaignsResponse.isLoading && campaignsResponse.data?.data) {
      setCampaignData(campaignsResponse.data?.data);
    }
  }, [campaignsResponse]);

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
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
      {campaignsResponse.isLoading ? (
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
