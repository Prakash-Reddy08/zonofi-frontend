import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import {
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

export const ThreadSearchScreen: React.FC<
  ThreadsStackNavProps<'ThreadSearchScreen'>
> = ({ searchType, navigation }) => {
  const onClose = () => {
    navigation.canGoBack && navigation.goBack();
  };

  return (
    // <ImageBackground source={PNGS.HeaderBackgroundSmall} resizeMode="stretch">
    //   <StatusBar translucent backgroundColor={'transparent'} />
    <Animated.View
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
      style={[
        { backgroundColor: colors['lightTheme'].white },
        globalStyles.bottomBorderR12,
        globalStyles.pT10,
      ]}
    >
      <AnimatedSearchBar
        onPress={() => {
          dispatch(updateSearchKey(''));
          onClose();
        }}
        recentSearchType={RecentSearchTypes.THREADS}
        placeholder={Strings.SEARCH_BY_THREAD_NAME}
      />

      <ThreadSearchView navigation={navigation} closeSearch={onClose} />
    </Animated.View>
    // </ImageBackground>
  );
};
