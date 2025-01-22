import React, { useEffect, useRef, useState } from 'react';
import { Keyboard } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  getWorkspaceId,
  updateSearchKey,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import {
  AddCustomerModal,
  AnimatedSearchBar,
  Strings,
  ThreadSearchView,
  Toast,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import Animated, { SlideInRight, SlideOutLeft } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThreadsStackNavProps } from '@zonofi/zono-app';

export const ThreadSearchScreen: React.FC<
  ThreadsStackNavProps<'ThreadSearchScreen'>
> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [hasDefaultCfas, setHasDefaultCfas] = useState(false);
  const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
    useLazyGetAllLocationsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const addCustomerModalRef = useRef<BottomSheetModal>(null);

  useEffect(() => {
    fetchCFAsLoaction({
      workspaceId: workspaceId as string,
    });
  }, [workspaceId]);

  useEffect(() => {
    if (
      fetchCFAsLoactionResponse.isSuccess &&
      fetchCFAsLoactionResponse.data?.cfas
    ) {
      const cfasDivisionData = fetchCFAsLoactionResponse.data?.cfas;
      const hasDefaultCfas = cfasDivisionData.some(
        (item) => item.isDefault === true
      );
      setHasDefaultCfas(hasDefaultCfas);
    }
  }, [fetchCFAsLoactionResponse]);

  const onClose = () => {
    navigation.canGoBack() && navigation.goBack();
  };
  const onOpenAddCustomerModal = () => {
    Keyboard.dismiss();
    dispatch(updateSearchKey(''));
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
          globalStyles.pB20,
        ]}
      >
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
      <AddCustomerModal
        ref={addCustomerModalRef}
        onLeftPress={() => addCustomerModalRef.current?.dismiss()}
        hasDefaultCfas={hasDefaultCfas}
      />
      <Toast />
    </>
  );
};
