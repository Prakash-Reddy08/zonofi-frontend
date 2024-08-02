import React, { useMemo, useCallback } from 'react';
import { View, Animated as RNAnimated } from 'react-native';
import {
  ACTUAL_WIDTH,
  FromInvoicesRequestView,
  PaymentRequestView,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';

const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;

export const PaymentRequestScreen: React.FC<
  SellerActionStackNavProps<'UploadInvoiceScreen'>
> = ({ navigation, route }) => {
  const headerTransparentOnScroll = new RNAnimated.Value(0);
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};

  //@ts-ignore
  const initialPage = route?.params?.initialPage ?? 0;

  const firmList = useMemo(
    () => [
      { key: 'first', title: 'Request' },
      { key: 'second', title: 'From Invoices' },
    ],
    []
  );

  const FirstRoute = useCallback(() => {
    return (
      <PaymentRequestView
        navigation={navigation}
        onAddNewQRPress={() =>
          navigation.navigate(ZONOAPPROUTES.PAYMENT_ADD_QR_SCREEN, {
            channelName: channelName,
          })
        }
        screen={'paymentview'}
      />
    );
  }, [navigation, channelName]);

  const SecondRoute = useCallback(() => {
    return (
      <FromInvoicesRequestView
        navigation={navigation}
        channelName={channelName}
      />
    );
  }, [navigation, channelName]);

  const renderFirm = useCallback(
    (route: { key: string }) => {
      switch (route.key) {
        case 'first':
          return <FirstRoute />;
        case 'second':
          return <SecondRoute />;
        default:
          return null;
      }
    },
    [FirstRoute, SecondRoute]
  );

  return (
    <View
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].red,
        },
      ]}
    >
      <TabView
        currScreenName={ZONOAPPROUTES.PAYMENT_REQUEST_SCREEN}
        SceneList={firmList}
        renderScene={renderFirm}
        tabBarConfig={{
          height: SLIDER_HEIGHT,
          safeMargins: SAFE_MARGINS,
          tabContainerStyle: { marginTop: 20 },
          tabsTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabsTextColor,
          tabSliderTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderTextColor,
          tabViewBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewBackgroundColor,
          tabSliderBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderBackgroundColor,
          tabViewTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
          internalItemPaddingHorizontal: 20,
          showHeader: true,
        }}
        headerProps={{
          headerText: Strings.PAYMENT_REQUEST,
          showNavigator: true,
          headerTextWidth: ACTUAL_WIDTH * 0.7,
          subHeaderText: `${Strings.THREADS} / ${channelName}` || '',
        }}
        viewBackgroundColor={colors['lightTheme'].background}
        headerTransparentOnScroll={headerTransparentOnScroll}
        scrollEnabled={false}
        initialPagePosition={initialPage}
      />
    </View>
  );
};
