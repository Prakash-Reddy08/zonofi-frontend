import React, { forwardRef, Ref } from 'react';
import { View } from 'react-native';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { OrdersSearchView } from './orders-search-view';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../common';
import { colors, globalStyles } from '../styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

interface OrdersScreenSearchModalProps {
  navigateToOrderDetails: (id: string) => void;
  placeholderText: string;
  parentScreenType?: string;
}

export const OrdersScreenSearchModal = forwardRef(
  (
    {
      navigateToOrderDetails,
      placeholderText,
      parentScreenType,
    }: OrdersScreenSearchModalProps,
    ref: Ref<BottomSheetModal>,
  ) => {
    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    const closeModal = () => {
      dispatch(updateSearchKey(''));
      ref?.current?.close();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        topInset={statusBarHeight}
        activeOffsetY={[-300, 300]}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].header },
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            onPress={closeModal}
            recentSearchType={RecentSearchTypes.ORDERS}
            placeholder={placeholderText}
          />
        </View>
        <OrdersSearchView
          navigateToOrderDetails={(id) => {
            closeModal();
            navigateToOrderDetails(String(id));
          }}
          parentScreenType={parentScreenType}
        />
      </BottomSheetModalWrapper>
    );
  },
);
