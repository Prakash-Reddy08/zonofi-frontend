import React, { Ref, forwardRef } from 'react';
import { View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../../common';
import { ZONOAPPROUTES } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { PaymentSearchView } from './payment-search-view';
import { useNavigation } from '@react-navigation/native';
import { Strings } from '../../locales';

interface PaymentSearchModalProps {}

export const PaymentSearchModal = forwardRef(
  (props: PaymentSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['97%'], []);
    const activeOffsetY = [-250, 250];
    const navigation = useNavigation();
    const onPress = (id: string) => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.PAYMENT_DETAILS_SCREEN,
        params: {
          id,
          screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
        },
      });
      // @ts-ignore
      ref?.current?.dismiss();
    };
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
              ref?.current?.dismiss();
            }}
            recentSearchType={RecentSearchTypes.Invoice}
            placeholder={Strings.SEARCH_BY_CUSTOMER_INVOICE_NO}
          />
        </View>
        <PaymentSearchView onPress={onPress} />
      </BottomSheetModalWrapper>
    );
  }
);
