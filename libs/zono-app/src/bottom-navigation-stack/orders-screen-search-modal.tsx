import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  getTabsCurrentIndex,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

import React, { Ref, forwardRef } from 'react';
import { View } from 'react-native';
import { AnimatedSearchBar, BlurBackground } from '../common';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { OrdersView } from './orders-view';
import { TrackPOView } from './track-po-view';

interface OrdersScreenSearchModalProps {
  navigateToOrderDetails: (id: number) => void;
  navigateToPODetails: (id: string) => void;
}

export const OrdersScreenSearchModal = forwardRef(
  (props: OrdersScreenSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['97%'], []);
    const currentIndex = useAppSelector(getTabsCurrentIndex);
    const activeOffsetY = [-250, 250];
    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        backdropComponent={() => <BlurBackground />}
        handleComponent={null}
        activeOffsetY={activeOffsetY}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].midnightBlue },
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              ref?.current?.close();
            }}
            recentSearchType={RecentSearchTypes.ORDERS}
            placeholder={Strings.SEARCH_BY_SKU_OR_PRODUCT}
          />
        </View>

        {currentIndex === 0 ? (
          <OrdersView
            searchView={true}
            navigate={props.navigateToOrderDetails}
          />
        ) : (
          <TrackPOView searchView={true} navigate={props.navigateToPODetails} />
        )}
      </BottomSheetModal>
    );
  }
);
