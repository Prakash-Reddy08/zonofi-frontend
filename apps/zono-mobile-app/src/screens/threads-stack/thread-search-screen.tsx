import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  Strings,
  ThreadSearchView,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import Animated, { SlideInRight, SlideOutLeft } from 'react-native-reanimated';
import { PNGS } from '../../assets/pngs';
import { ImageBackground } from 'react-native';
import { StatusBar } from 'react-native';
import { ThreadsStackNavProps } from '../../navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const ThreadSearchScreen: React.FC<
  ThreadsStackNavProps<'ThreadSearchScreen'>
> = ({ searchType, navigation }) => {
  const onClose = () => {
    navigation.canGoBack && navigation.goBack();
  };
  const insets = useSafeAreaInsets();
  return (
    <Animated.View
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].background,
          marginTop: insets.top,
        },
        globalStyles.bottomBorderR12,
        globalStyles.pT10,
      ]}
    >
      <ImageBackground
        source={PNGS.HeaderBackgroundSmall}
        style={{
          height: 100,
          width: ACTUAL_WIDTH,
          position: 'absolute',
          top: -StatusBar.currentHeight,
        }}
        resizeMode="stretch"
      />
      <AnimatedSearchBar
        onPress={() => {
          dispatch(updateSearchKey(''));
          onClose();
        }}
        recentSearchType={RecentSearchTypes.THREADS}
        placeholder={Strings.SEARCH_BY_THREAD_NAME}
        searchBarBackGroundColor={colors['lightTheme'].white}
      />

      <ThreadSearchView navigation={navigation} closeSearch={onClose} />
    </Animated.View>
  );
};
