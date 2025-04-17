import { useFocusEffect } from '@react-navigation/native';
import {
  ACTUAL_WIDTH,
  LOTTIE,
  ScreenWrapper,
  Strings,
  Text,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  useGetOrderProcessed,
} from '@zonofi/zono-app';
import LottieView from 'lottie-react-native';
import React from 'react';
import { View } from 'react-native';
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { PublishToBotRes } from '@zonofi/seller-rtk-store';
import { ActivityIndicator } from 'react-native-paper';

interface OrderProcessState {
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
}
const LOTIE_HEIGHT = 200;

export const OrderProcessScreen: React.FC<
  SellerActionStackNavProps<'OrderProcessScreen'>
> = ({ navigation, route }) => {
  const [orderProcessState, setOrderProcessState] =
    React.useState<OrderProcessState>({
      isLoading: true,
      isError: false,
      isSuccess: false,
    });

  const onSuccess = (res: PublishToBotRes) => {
    setOrderProcessState({
      isLoading: false,
      isError: false,
      isSuccess: true,
    });
    setTimeout(() => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
        screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
        params: {
          fromCreateOrder: true,
          orderId: res?.id,
          customerId: res?.customerId,
        },
      });
    }, 2000);
  };

  const onError = () => {
    setOrderProcessState({
      isLoading: false,
      isError: true,
      isSuccess: false,
    });
    setTimeout(() => navigation.canGoBack() && navigation.goBack(), 2000);
  };

  useGetOrderProcessed({
    onSuccess,
    onError,
    fileSource: route.params.fileSource,
    contentType: route.params.contentType,
  });

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        setOrderProcessState({
          isLoading: true,
          isError: false,
          isSuccess: false,
        });
      };
    }, [])
  );

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.alCentJcCenter,
        {
          backgroundColor: colors['lightTheme'].background,
        },
      ]}
    >
      <View style={[globalStyles.alCentJcCenter, globalStyles.gap12]}>
        {orderProcessState.isLoading ? (
          <ActivityIndicator
            size={100}
            color={colors['lightTheme'].brandiesBlue}
          />
        ) : (
          <LottieView
            source={
              orderProcessState.isError
                ? LOTTIE.ErrorCircle
                : LOTTIE.SuccessTickCircle
            }
            autoPlay
            loop
            style={{ height: LOTIE_HEIGHT, width: ACTUAL_WIDTH }}
            useNativeLooping
            renderMode="HARDWARE"
          />
        )}
        <Text
          style={[
            globalStyles.ttHovesDemiBold18,
            {
              color: colors['lightTheme'].textPrimary,
            },
          ]}
        >
          {orderProcessState.isLoading
            ? Strings.ORDER_PROCESSING
            : orderProcessState.isSuccess
            ? Strings.ORDER_PROCESSED_SUCCESS
            : Strings.ORDER_PROCESSED_FAILED}
        </Text>
      </View>
    </ScreenWrapper>
  );
};
