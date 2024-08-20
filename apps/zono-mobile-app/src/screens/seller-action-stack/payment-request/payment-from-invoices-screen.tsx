import React from 'react';
import { View } from 'react-native';
import {
  PaymentRequestView,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';
import { getCurrentChannel, store } from '@zonofi/seller-rtk-store';

export const PaymentFromInvoicesScreen: React.FC<
  SellerActionStackNavProps<'PaymentFromInvoicesScreen'>
> = ({ navigation, route }) => {
  const handleGoBack = () => {
    navigation.navigate(ZONOAPPROUTES.PAYMENT_REQUEST_SCREEN, {
      initialPage: 1,
    });
  };

  const channel = getCurrentChannel(store.getState());
  const { channelName } = channel || {};

  const { data } = route?.params;

  return (
    <View
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].background,
        },
      ]}
    >
      <TopHeader
        headerText={Strings.PAYMENT_REQUEST}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
      />

      <PaymentRequestView
        allItems={data}
        navigation={navigation}
        screen={'invoiceview'}
      />
    </View>
  );
};
