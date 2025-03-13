import { useFocusEffect } from '@react-navigation/native';
import { getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  CartStackNavProps,
  colors,
  globalStyles,
  LOTTIE,
  Strings,
  Text,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import LottieView from 'lottie-react-native';
import React, { useCallback, useEffect, useRef } from 'react';
import { BackHandler } from 'react-native';
import { Animated, TouchableOpacity, View } from 'react-native';

const SUCCESS_VIEW_HEIGHT = ACTUAL_HEIGHT * 0.18;

export const CartSuccessScreen: React.FC<
  CartStackNavProps<'CartSuccessScreen'>
> = ({ navigation, route }) => {
  const noMessageRef = useRef<LottieView>(null);
  const messageRef = useRef<LottieView>(null);

  const { order, skuCount } = route.params?.data || {};
  const { refOrderNumber, id, inviteId } = order || {};
  const currentChannelId = useAppSelector(getCurrentChannelId);

  const slideAnim = React.useRef(new Animated.Value(ACTUAL_HEIGHT)).current; // Initial position for the sliding view
  const [showMessage, setShowMessage] = React.useState(false);

  useEffect(() => {
    if (!showMessage) {
      noMessageRef.current?.play();
    }
    messageRef.current?.play();

    return () => {
      noMessageRef.current?.reset();
      messageRef.current?.reset();
    };
  }, []);

  const handleAnimationFinish = () => {
    setShowMessage(true);
    Animated.timing(slideAnim, {
      toValue: 0, // Move to the top (slide in)
      duration: 500, // Animation duration in ms
      useNativeDriver: true,
    }).start();
  };

  const navigateToThread = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    });
  };

  const navigateToOrderDetail = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: { orderId: id, customerId: inviteId },
    });
  };

  const navigateToOrders = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.ORDERS_SCREEN,
    });
  };

  const actions = [
    {
      text: currentChannelId ? Strings.GO_TO_THREAD : Strings.GO_TO_ORDERS,
      onPress: currentChannelId ? navigateToThread : navigateToOrders,
      style: [
        globalStyles.pH60,
        globalStyles.borderRd12,
        globalStyles.pV18,
        {
          backgroundColor: colors['lightTheme'].black,
        },
      ],
      textColor: colors['lightTheme'].white,
    },
    ...(id
      ? [
          {
            text: Strings.VIEW_ORDERS.slice(0, -1),
            onPress: navigateToOrderDetail,
            textColor: colors['lightTheme'].black,
            style: [],
          },
        ]
      : []),
  ];

  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        navigation.goBack();
        navigation.goBack();
        return true; // Prevent the default back action
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      );

      return () => backHandler.remove(); // Clean up the back handler on component unmount
    }, [navigation])
  );
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcCenter,
        {
          backgroundColor: 'green',
        },
      ]}
    >
      {!showMessage && (
        <LottieView
          ref={noMessageRef}
          source={LOTTIE.SuccessTick}
          autoPlay
          loop={false}
          style={{
            height: SUCCESS_VIEW_HEIGHT,
            width: ACTUAL_WIDTH,
          }}
          onAnimationFinish={handleAnimationFinish}
          useNativeLooping
          renderMode="HARDWARE"
        />
      )}
      {showMessage && (
        <Animated.View
          style={[
            globalStyles.flex1,
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.gap60,
            {
              position: 'absolute',
              bottom: 0,
              backgroundColor: colors['lightTheme'].white,
              width: '100%',
              height: '100%',
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={globalStyles.alignItemsCenter}>
            <LottieView
              ref={messageRef}
              source={LOTTIE.VerifiedGreen}
              autoPlay
              loop={false}
              style={{ height: 120, width: 120 }}
              onAnimationFinish={handleAnimationFinish}
              useNativeLooping
              renderMode="HARDWARE"
            />

            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.mT24,
                globalStyles.mB8,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.CHECKOUT_SUCCESS}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.lineHeight16,
                {
                  color: colors['lightTheme'].deepIndigo,
                },
              ]}
            >
              {Strings.ORDER_HAS_PLACED_X.replace('X', skuCount.toString())}
            </Text>
            {refOrderNumber && (
              <Text
                style={[
                  globalStyles.mT4,
                  globalStyles.ttHovesMedium14,
                  globalStyles.lineHeight16,
                  {
                    color: colors['lightTheme'].deepIndigo,
                  },
                ]}
              >{`Order Number: ${refOrderNumber} `}</Text>
            )}
          </View>
          <View style={[globalStyles.alignItemsCenter, globalStyles.gap24]}>
            {actions.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={item.onPress}
                style={item.style}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    {
                      color: item.textColor,
                    },
                  ]}
                >
                  {item.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      )}
    </View>
  );
};
