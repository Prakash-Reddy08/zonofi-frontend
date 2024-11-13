import React from 'react';
import { View } from 'react-native';
import {
  ACTUAL_WIDTH,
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
  store,
} from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from '../../../navigation';

export const SendCampaignScreen: React.FC<
  SellerActionStackNavProps<'SendCampaignScreen'>
> = ({ navigation }) => {
  const channel = getCurrentChannel(store.getState());
  const { channelName } = channel || {};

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
      <SendCampaignList
        onCreateCampaign={onCreateNewCampaign}
        onCampaignItemPress={onCampaignItemPress}
        onCreateNewCampaign={onCreateNewCampaign}
      />
    </View>
  );
};
