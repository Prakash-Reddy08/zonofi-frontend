import { View } from 'react-native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  GradientButton,
  ListShimmerLoader,
  SendCampaignList,
  Strings,
  TopHeader,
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
import { useEffect, useState } from 'react';

export const SendCampaignListScreen: React.FC<
  SellerActionStackNavProps<'SendCampaignListScreen'>
> = ({ navigation, route }) => {
  const channel = getCurrentChannel(store.getState());
  const selectedPrincipal2 = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { channelName } = channel || {};

  const [fetchCampaigns, campaignsResponse] = useLazyGetAllCampaignsQuery();

  const [campaignData, setCampaignData] = useState<CampaignItem[]>();

  useEffect(() => {
    fetchCampaigns({
      workspaceId,
      sellerWorkspaceId:
        selectedPrincipal2?.principalWorkspaceId || workspaceId,
    });
  }, []);

  useEffect(() => {
    if (!campaignsResponse.isLoading && campaignsResponse.data?.data) {
      setCampaignData(campaignsResponse.data?.data);
    }
  }, [campaignsResponse]);

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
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
        <SendCampaignList data={campaignData ?? []} />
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
            onPress={() => {}}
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
