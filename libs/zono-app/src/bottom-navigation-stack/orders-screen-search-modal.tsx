import React, { forwardRef, Ref, useImperativeHandle } from 'react';
import { View } from 'react-native';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { OrdersSearchView } from './orders-search-view';
import {
  AnimatedSearchBar,
  FullScreenModalWrapper,
  FullScreenModalWrapperHandle,
} from '../common';
import { colors, globalStyles } from '../styles';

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
    ref: Ref<FullScreenModalWrapperHandle>,
  ) => {
    const closeModal = () => {
      dispatch(updateSearchKey(''));
      ref?.current?.close();
    };

    return (
      <FullScreenModalWrapper
        ref={ref}
        backgroundColor={colors.lightTheme.header}
      >
        <View style={[globalStyles.bottomBorderR12, globalStyles.pT10]}>
          <AnimatedSearchBar
            onPress={closeModal}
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
      </FullScreenModalWrapper>
    );
  },
);
