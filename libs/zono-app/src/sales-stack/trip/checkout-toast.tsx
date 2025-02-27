import { useNavigation } from '@react-navigation/native';
import {
  getActiveVisitCustomer,
  getTopHeaderHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { View } from 'react-native';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { GradientButton, Text } from '../../common';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { Strings } from '../../locales';

const BUTTON_WIDTH = 98;

export const CheckoutToast = () => {
  const navigation = useNavigation();
  const checkinCustomer = useAppSelector(getActiveVisitCustomer);

  const { getChannelDetailsByCustomer, channelDetailsIsLoading } =
    useGetChannelDetails({
      onSuccess: (data) => {
        // @ts-ignore
        navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
          screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
        });
      },
    });

  const onPress = () => {
    if (checkinCustomer?.id)
      getChannelDetailsByCustomer(checkinCustomer?.id, 'C');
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
        globalStyles.shadowGreylightEffect,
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
        {Strings.CHECKOUT_AT_X.replace('X', checkinCustomer?.name || 'N/A')}
      </Text>

      <GradientButton
        onPress={onPress}
        isLoading={channelDetailsIsLoading}
        text={Strings.CHECK_OUT}
        gradientColor={Array(2).fill(colors['lightTheme'].black)}
        containerStyle={[
          globalStyles.p8,
          globalStyles.borderRd16,
          {
            minWidth: BUTTON_WIDTH,
          },
        ]}
      />
    </View>
  );
};
