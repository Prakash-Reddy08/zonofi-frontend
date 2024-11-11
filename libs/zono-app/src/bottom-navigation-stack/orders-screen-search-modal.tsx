import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { View } from 'react-native';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../common';
import { colors, globalStyles } from '../styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OrdersSearchView } from './orders-search-view';

interface OrdersScreenSearchModalProps {
  navigateToOrderDetails: (id: number) => void;
  navigateToPoDetails: (id: string) => void;
  placeholderText: string;
  parentScreenType?: string;
}

export const OrdersScreenSearchModal = forwardRef(
  (props: OrdersScreenSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const { navigateToOrderDetails, placeholderText, parentScreenType } = props;
    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    const closeModal = () => {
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
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              closeModal();
            }}
            recentSearchType={RecentSearchTypes.ORDERS}
            placeholder={placeholderText}
          />
        </View>
        <OrdersSearchView
          navigateToOrderDetails={(id) => {
            closeModal();
            navigateToOrderDetails(id);
          }}
          parentScreenType={parentScreenType}
        />
      </BottomSheetModalWrapper>
    );
  }
);
