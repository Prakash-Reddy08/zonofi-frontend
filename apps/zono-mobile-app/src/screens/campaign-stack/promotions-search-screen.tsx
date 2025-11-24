import { isIos } from '@zonofi/common';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  AnimatedSearchBar,
  CampaignStackNavProps,
  PromotionsSearchView,
  ScreenWrapper,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import Animated, { SlideInRight, SlideOutLeft } from 'react-native-reanimated';

export const PromotionsSearchScreen: React.FC<
  CampaignStackNavProps<'PromotionsSearchScreen'>
> = ({ navigation, route }) => {
  const onCancel = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  return (
    <ScreenWrapper statusColor={colors['lightTheme'].background}>
      <Animated.View
        entering={SlideInRight.duration(300)}
        exiting={SlideOutLeft.duration(300)}
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].background },
          globalStyles.bottomBorderR12,
        ]}
      >
        <AnimatedSearchBar
          onPress={() => {
            dispatch(updateSearchKey(''));
            onCancel();
          }}
          recentSearchType={RecentSearchTypes.CAMPAIGNS}
          placeholder={'Search By Campaign Name'}
          searchBarBackGroundColor={colors['lightTheme'].white}
        />
        <PromotionsSearchView />
      </Animated.View>
    </ScreenWrapper>
  );
};
