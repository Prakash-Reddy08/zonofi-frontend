import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  getTabsCurrentIndex,
  store,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { View, Text } from 'react-native';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../common';
import { colors, globalStyles } from '../styles';
import { Strings, ZONOAPPROUTES } from '../constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OrdersSearchView } from './orders-search-view';
import { TrackPOSearchView } from './track-po-search-view';
import { CheckInSearchView } from './checkin-search-view';

interface OrdersScreenSearchModalProps {
  navigateToOrderDetails: (id: number) => void;
  navigateToPoDetails: (id: string) => void;
  placeholderText: string;
  parentScreenType?: string;
  type?: string
}

export const OrdersScreenSearchModal = forwardRef(
  (props: OrdersScreenSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      navigateToOrderDetails,
      navigateToPoDetails,
      placeholderText,
      parentScreenType,
      type
    } = props;
    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const currentIndex = getTabsCurrentIndex(store.getState())[
      ZONOAPPROUTES.ORDERS_SCREEN
    ];

    console.log('currentIndex----->', currentIndex)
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
            recentSearchType={type === 'Checkin'
              ? RecentSearchTypes.CHECKIN
              : RecentSearchTypes.ORDERS}
            placeholder={placeholderText}
          />
        </View>

        {currentIndex === 0 ? (
          <OrdersSearchView
            navigateToOrderDetails={(id) => {
              closeModal();
              navigateToOrderDetails(id);
            }}
            parentScreenType={parentScreenType}
          />
        ) : (
          type === 'Checkin' ?
            <CheckInSearchView
              recentSearchType={RecentSearchTypes.CHECKIN}
              // isLoading={undefined} 
              recordsFound={0}
            />
            :
            <TrackPOSearchView
              navigateToPODetails={(id) => {
                closeModal();
                navigateToPoDetails(id);
              }}
            />
        )}
      </BottomSheetModalWrapper>
    );
  }
);
