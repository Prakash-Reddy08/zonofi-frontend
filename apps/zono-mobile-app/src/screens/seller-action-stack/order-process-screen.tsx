import { useFocusEffect } from '@react-navigation/native';
import {
  ACTUAL_WIDTH,
  LOTTIE,
  Text,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  useGetOrderProcessed,
} from '@zonofi/zono-app';
import LottieView from 'lottie-react-native';
import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { PublishToBotRes } from '@zonofi/seller-rtk-store';

interface OrderProcessState {
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
}
const LOTIE_HEIGHT = 200;

export const OrderProcessScreen: React.FC<
  SellerActionStackNavProps<'OrderProcessScreen'>
> = ({ navigation, route }) => {
  const animationRef = useRef<LottieView>(null);

  useEffect(() => {
    animationRef.current?.play();

    return () => {
      animationRef.current?.reset();
    };
  }, []);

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
    <View
      style={[
        globalStyles.flex1,
        globalStyles.alCentJcCenter,
        {
          backgroundColor: colors['lightTheme'].background,
        },
      ]}
    >
      <View style={[globalStyles.alCentJcCenter, globalStyles.gap12]}>
        <LottieView
          ref={animationRef}
          source={
            orderProcessState.isLoading
              ? LOTTIE.LoadingCircle
              : orderProcessState.isError
              ? LOTTIE.ErrorCircle
              : LOTTIE.SuccessTickCircle
          }
          autoPlay
          loop
          style={{ height: LOTIE_HEIGHT, width: ACTUAL_WIDTH }}
          useNativeLooping
          renderMode="HARDWARE"
        />

        <Text
          style={[
            globalStyles.ttHovesDemiBold18,
            {
              color: colors['lightTheme'].textPrimary,
            },
          ]}
        >
          {orderProcessState.isLoading
            ? 'Order is currently getting processed'
            : orderProcessState.isSuccess
            ? 'Order Processed Successfully'
            : 'Order Failed to Processed'}
        </Text>
      </View>
    </View>
  );
};
