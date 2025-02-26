import { useNavigation } from '@react-navigation/native';
import { getTopHeaderHeight, useAppSelector } from '@zonofi/seller-rtk-store';
import { StyleSheet } from 'react-native';
import { View } from 'react-native';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { GradientButton, Text } from '../../common';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const CheckoutToast = () => {
    const { name: customerName = '' } =
      useAppSelector(getActiveVisitCustomer) || {};

  const navigation = useNavigation();
  const onPress = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    });
  };
  const topHeaderHeight = useAppSelector(getTopHeaderHeight);
  const topInset = useSafeAreaInsets()?.top;
  return (
    <View
      style={[
        globalStyles.posAbsolute,
        globalStyles.posRight0,
        globalStyles.posLeft0,
        globalStyles.pH16,
        globalStyles.pV8,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.gap36,
        globalStyles.shadowGrey90EffectY2,
        globalStyles.borderRdBottom12,
        {
          top: topHeaderHeight + topInset,
          backgroundColor: colors['lightTheme'].paleRose,
          zIndex: 99,
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          {
            color: colors['lightTheme'].primaryTextBlack,
            maxWidth: ACTUAL_WIDTH * 0.5,
          },
        ]}
      >
        {Strings.CHECKOUT_AT_X.replace('X', 'Customers Location do you know')}
      </Text>

      <GradientButton
        onPress={onPress}
        text={Strings.CHECK_OUT}
        gradientColor={Array(2).fill(colors['lightTheme'].black)}
        containerStyle={[globalStyles.p8, globalStyles.borderRd16]}
      />
    </View>
  );
};
