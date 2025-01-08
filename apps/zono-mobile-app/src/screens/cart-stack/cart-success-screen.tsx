import { getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  CartStackNavProps,
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { TouchableOpacity } from 'react-native';
import { View } from 'react-native';

export const CartSuccessScreen: React.FC<
  CartStackNavProps<'CartSuccessScreen'>
> = ({ navigation, route }) => {
  const { order, skuCount } = route.params?.data || {};
  const { refOrderNumber, id, inviteId } = order || {};
  const currentChannelId = useAppSelector(getCurrentChannelId);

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

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcCenter,
        globalStyles.gap60,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <View style={globalStyles.alignItemsCenter}>
        <SVGS.VerifiedGreen height={120} width={120} />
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
    </View>
  );
};
