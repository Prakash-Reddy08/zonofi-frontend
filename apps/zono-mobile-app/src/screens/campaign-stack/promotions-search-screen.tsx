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
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const PromotionsSearchScreen: React.FC<
  CampaignStackNavProps<'PromotionsSearchScreen'>
> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const onCancel = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  return (
    <ScreenWrapper>
      <Animated.View
        entering={SlideInRight.duration(300)}
        exiting={SlideOutLeft.duration(300)}
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].background,
            marginTop: isIos() ? 0 : insets.top,
          },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
          globalStyles.pB20,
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
          placeHolderStyle={[
            globalStyles.height50,
            globalStyles.pV0,
            globalStyles.ttHovesMedium15,
          ]}
        />
        <PromotionsSearchView />
      </Animated.View>
    </ScreenWrapper>
  );
};
