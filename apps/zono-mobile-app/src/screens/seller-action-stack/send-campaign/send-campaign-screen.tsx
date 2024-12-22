import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  SendCampaignList,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  Text,
  useGetIsUserPermitted,
} from '@zonofi/zono-app';
import {
  CampaignItem,
  getCurrentChannel,
  store,
} from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from '@zonofi/zono-app';

export const SendCampaignListScreen: React.FC<
  SellerActionStackNavProps<'SendCampaignListScreen'>
> = ({ navigation }) => {
  const channel = getCurrentChannel(store.getState());
  const { channelName, customerId } = channel || {};
  const campaignWrite = useGetIsUserPermitted(['campaign_write']);

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const onCreateNewCampaign = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CREATE_NEW_CAMPAIGN__SCREEN);
  };

  const onCampaignItemPress = (item: CampaignItem) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
      params: {
        id: item?.id,
        isUserPermitted: true,
      },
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
        headerText={Strings.CAMPAIGNS}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
        extraAction={
          campaignWrite && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onCreateNewCampaign}
              style={[
                globalStyles.pH12,
                globalStyles.pV8,
                globalStyles.borderRd24,
                globalStyles.borderWidth1,
                { borderColor: colors['lightTheme'].black },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {Strings.CREATE_NEW}
              </Text>
            </TouchableOpacity>
          )
        }
      />
      <SendCampaignList
        onCreateCampaign={onCreateNewCampaign}
        onCampaignItemPress={onCampaignItemPress}
        showCreateCampaign
        datesChanged={false}
        customerId={customerId}
        showTargetCount={false}
        showFullMetrics
      />
    </View>
  );
};
