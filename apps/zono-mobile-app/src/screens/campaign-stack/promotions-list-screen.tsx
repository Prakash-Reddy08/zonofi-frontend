import React from 'react';
import { View } from 'react-native';
import {
  colors,
  Strings,
  TopHeader,
  globalStyles,
  ZONOAPPROUTES,
  SendCampaignList,
  useGetHeaderText,
  BottomNavigationStackNavProps,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import { CampaignItem } from '@zonofi/seller-rtk-store';

export const PromotionsListScreen: React.FC<
  BottomNavigationStackNavProps<'PromotionsListScreen'>
> = ({ navigation, route }) => {
  const { subHeaderText } = useGetHeaderText();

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

  return (
    <View
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].homeScreen.backgroundColor,
          marginBottom: route?.params?.bottomInsets,
        },
      ]}
    >
      <TopHeader
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        headerText={Strings.PROMOTIONS}
        subHeaderText={subHeaderText}
        onSearchClick={() =>
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
            screen: ZONOAPPROUTES.PROMOTION_SEARCH_SCREEN,
          })
        }
        onFilterClick={() => {}}
        onCalendarClick={() => {}}
      />
      <SendCampaignList
        onCampaignItemPress={onCampaignItemPress}
        showMetrics
        showCustomers={false}
      />
    </View>
  );
};
