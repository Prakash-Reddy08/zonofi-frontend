import React, { useEffect } from 'react';
import { TouchableOpacity } from 'react-native';
import {
  Text,
  colors,
  Strings,
  TopHeader,
  ACTUAL_WIDTH,
  globalStyles,
  ZONOAPPROUTES,
  SendCampaignList,
  ScreenWrapper,
} from '@zonofi/zono-app';
import {
  store,
  CampaignItem,
  getCurrentChannel,
  dispatch,
  removeSelectedIds,
  updatedBuyerSelectedIds,
  updateScreenRoute,
  updateTemplateCampaignData,
  updateTemplateData,
  useGetIsUserPermitted,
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

  useEffect(() => {
    dispatch(removeSelectedIds());
    dispatch(updatedBuyerSelectedIds(null));
    dispatch(updateTemplateCampaignData({}));
    dispatch(updateTemplateData(null));
  }, []);

  const onCreateNewCampaign = () => {
    dispatch(updateScreenRoute(ZONOAPPROUTES.SEND_CAMPAIGN_LIST_SCREEN));
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.SELECT_CAMPAIGN_TEMPLATE_SCREEN,
    });
  };

  const onCampaignItemPress = (item: CampaignItem) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
      params: {
        id: item?.id,
      },
    });
  };

  return (
    <ScreenWrapper
      containerStyle={[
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
        // extraAction={
        //   campaignWrite && (
        //     <TouchableOpacity
        //       activeOpacity={0.7}
        //       onPress={onCreateNewCampaign}
        //       style={[
        //         globalStyles.pH12,
        //         globalStyles.pV8,
        //         globalStyles.borderRd24,
        //         globalStyles.borderWidth1,
        //         { borderColor: colors['lightTheme'].black },
        //       ]}
        //     >
        //       <Text
        //         style={[
        //           globalStyles.ttHovesDemiBold14,
        //           { color: colors['lightTheme'].black },
        //         ]}
        //       >
        //         {Strings.CREATE_NEW}
        //       </Text>
        //     </TouchableOpacity>
        //   )
        // }
      />
      <SendCampaignList
        onCreateCampaign={onCreateNewCampaign}
        onCampaignItemPress={onCampaignItemPress}
        showCreateCampaign={false}
        customerId={customerId}
        showTargetCount={false}
      />
    </ScreenWrapper>
  );
};
