import { StyleSheet, Text, View } from 'react-native';
import React, { FC, useCallback, useRef } from 'react';
import {
  DaybookModalGroup,
  DaybookScreenModalRef,
  FilterSelectionItemOptions,
  OrdersView,
  ScreenWrapper,
  SearchFilterHeader,
  SellerActionStackNavProps,
  Strings,
  TopHeader,
} from '@zonofi/zono-app';
import {
  getCurrentChannel,
  MobileSiftScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const SendOrderReceiptScreen: FC<
  SellerActionStackNavProps<'SendOrderReceiptScreen'>
> = ({ navigation, route }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const ref = useRef<DaybookScreenModalRef>(null);


  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const handlePresentModalPress = useCallback(() => {
     ref.current?.onShowFilterModal();
    }, []);

  const handleAppliedFilterPress = useCallback(
    (filter: FilterSelectionItemOptions) => {
      ref.current?.openAppliedFilter(filter);
    },
    []
  );

  return (
    <ScreenWrapper>
      <TopHeader
        headerText={Strings.SEND_ORDER_RECEIPT}
        onCrossPress={onGoBack}
        subHeaderText={channelName || ''}
      />
      <View>
        <SearchFilterHeader
          onFilterPress={handlePresentModalPress}
          openFilters={handleAppliedFilterPress}
          screen={MobileSiftScreen.ORDERS as MobileSiftScreen}
          chipfilterKey={Strings.ORDER_STATUS as FilterSelectionItemOptions}
        />
      </View>
      <OrdersView
        paddingTop={0}
        setDatesChanged={() => {}}
        datesChanged={true}
      />
      <DaybookModalGroup
        ref={ref}
        daybookRoute={'orders'}
        filterScreen={'Orders' as MobileSiftScreen}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({});
