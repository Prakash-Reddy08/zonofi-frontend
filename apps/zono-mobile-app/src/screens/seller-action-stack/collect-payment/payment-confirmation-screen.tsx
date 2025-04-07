import { FC } from 'react';
import { TouchableOpacity, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  GradientButton,
  ScreenWrapper,
  Strings,
  SVGS,
  Text,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCurrentChannel, store } from '@zonofi/seller-rtk-store';

export const PaymentConfirmationScreen: FC<
  SellerActionStackNavProps<'PaymentConfirmationScreen'>
> = ({ navigation, route }) => {
  const { amount = '', type = '' } = route.params ?? {};
  const channel = getCurrentChannel(store.getState());
  const insets = useSafeAreaInsets();
  const statusBarHeight = insets.top;

  const onGoToThread = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.THREAD_SCREEN,
    });
  };

  const onHomeButton = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.HOME_SCREEN);
  };

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.mB12,
        globalStyles.alCentJcCenter,
        {
          backgroundColor: colors['lightTheme'].white,
          marginTop: statusBarHeight,
        },
      ]}
    >
      <SVGS.MoneyBag />
      <Text
        style={[
          globalStyles.ttHovesDemiBold20,
          globalStyles.textAlignCenter,
          globalStyles.mT32,
          {
            color: colors['lightTheme'].secondaryBlack,
            maxWidth: ACTUAL_WIDTH * 0.6,
          },
        ]}
      >
        {Strings.PAYMENT_CONFIRM_REQUEST}
      </Text>

      <Text
        style={[
          globalStyles.ttHovesMedium14,
          globalStyles.textAlignCenter,
          globalStyles.mT12,
          {
            color: colors['lightTheme'].deepIndigo,
            maxWidth: ACTUAL_WIDTH * 0.7,
          },
        ]}
      >
        {`${Strings.CONFIRM_PAYMENT} ${Strings.RUPEE_SIGN}${amount} via ${type} ${Strings.SENT_SUCCESSFULLY} `}
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            { color: colors['lightTheme'].deepIndigo },
          ]}
        >
          {`${channel?.channelName}.`}
        </Text>
      </Text>

      <View style={[globalStyles.mT60]}>
        <GradientButton
          onPress={onGoToThread}
          text={Strings.GO_TO_THREAD}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          containerStyle={[
            globalStyles.borderRd12,
            globalStyles.pV16,
            { paddingHorizontal: 80 },
          ]}
        />
      </View>

      <TouchableOpacity
        activeOpacity={0.7}
        style={[globalStyles.mT26]}
        onPress={onHomeButton}
        hitSlop={globalStyles.hitSlopStyle}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].black },
          ]}
        >
          {Strings.HOME}
        </Text>
      </TouchableOpacity>
    </ScreenWrapper>
  );
};
