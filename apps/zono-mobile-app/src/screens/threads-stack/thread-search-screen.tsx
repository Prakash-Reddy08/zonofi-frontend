import React from 'react';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  AnimatedSearchBar,
  ScreenWrapper,
  Strings,
  ThreadSearchView,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import Animated, { SlideInRight, SlideOutLeft } from 'react-native-reanimated';
import { ThreadsStackNavProps } from '@zonofi/zono-app';

export const ThreadSearchScreen: React.FC<
  ThreadsStackNavProps<'ThreadSearchScreen'>
> = ({ navigation }) => {
  const onClose = () => {
    dispatch(updateSearchKey(''));
    navigation.canGoBack() && navigation.goBack();
  };

  return (
    <ScreenWrapper
      statusColor={colors['lightTheme'].background}
      containerStyle={{
        backgroundColor: colors['lightTheme'].background,
      }}
    >
      <Animated.View
        entering={SlideInRight.duration(300)}
        exiting={SlideOutLeft.duration(300)}
        style={[
          globalStyles.flex1,
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
          globalStyles.pB20,
        ]}
      >
        <AnimatedSearchBar
          onPress={onClose}
          recentSearchType={RecentSearchTypes.THREADS}
          placeholder={Strings.SEARCH_BY_THREAD_NAME}
          searchBarBackGroundColor={colors['lightTheme'].white}
          placeHolderStyle={[globalStyles.pH6]}
        />

        <ThreadSearchView />
      </Animated.View>
    </ScreenWrapper>
  );
};
