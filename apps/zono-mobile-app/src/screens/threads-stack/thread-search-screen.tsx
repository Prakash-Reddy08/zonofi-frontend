import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  AddCustomerThreadModal,
  AnimatedSearchBar,
  Strings,
  ThreadSearchView,
  Toast,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import { ImageBackground, StatusBar } from 'react-native';
import Animated, { SlideInRight, SlideOutLeft } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PNGS } from '../../assets/pngs';
import { ThreadsStackNavProps } from '../../navigation';

export const ThreadSearchScreen: React.FC<
  ThreadsStackNavProps<'ThreadSearchScreen'>
> = ({ searchType, navigation }) => {
  const addCustomerModalRef = React.useRef<BottomSheetModal>();
  const onClose = () => {
    navigation.canGoBack && navigation.goBack();
  };
  const insets = useSafeAreaInsets();
  const onOpenAddCustomerModal = () => {
    addCustomerModalRef.current?.present();
  };
  return (
    <>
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

        <ThreadSearchView
          navigation={navigation}
          closeSearch={onClose}
          onPressAddCustomer={onOpenAddCustomerModal}
        />
      </Animated.View>
      <AddCustomerThreadModal
        ref={addCustomerModalRef}
        navigation={navigation}
      />
      <Toast position={{ top: 100 }} />
    </>
  );
};
