import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { View } from 'react-native';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../common';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { DateRangeInString } from '../types';
import { PaymentSearchView } from './payment-search-view';

interface PaymentSearchModalProps {
  dateRange: DateRangeInString;
}

export const PaymentSearchModal = forwardRef(
  (props: PaymentSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['97%'], []);
    const activeOffsetY = [-250, 250];

    const { dateRange } = props;

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        activeOffsetY={activeOffsetY}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              //@ts-ignore
              ref?.current?.close();
            }}
            recentSearchType={RecentSearchTypes.Invoice}
            placeholder={Strings.SEARCH_BY_CUSTOMER_INVOICE_NO}
          />
        </View>
        <PaymentSearchView dateRange={dateRange} searchRef={ref} />
      </BottomSheetModalWrapper>
    );
  }
);
