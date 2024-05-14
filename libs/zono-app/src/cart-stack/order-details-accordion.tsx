import { Text, View } from 'react-native';
import { AccordionT, AccordionTouchable, GradientButton } from '../common';
import { colors, globalStyles } from '../styles';
import Animated, {
  Easing,
  useAnimatedRef,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';
import React, { useMemo } from 'react';
import { mix } from '@shopify/react-native-skia';
import { getFormattedAmount } from '@zonofi/common';
import { LedgerEntry } from '../order-stack';
import { Divider } from 'react-native-paper';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import _ from 'lodash';
import { AppName, ImportSourceEnum } from '../types';
import {
  getActivePoOrderFiles,
  getSelectedPos,
  getTabsCurrentIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import UltimateConfig from 'react-native-ultimate-config';

interface OrderDetailsAccordionProps {
  legderData: {
    totalOrderValue: number;
    schemeSavings: number;
    grossOrderValue: number;
    netOrderValue: number;
    tax: number;
  };
  onPress?: () => void;
}

export const OrderDetailsAccordion: React.FC<OrderDetailsAccordionProps> = ({
  legderData,
  onPress,
}) => {
  const animatedRef = useAnimatedRef();
  const open = useSharedValue(false);
  const [more, setMore] = React.useState(true);
  const progress = useDerivedValue(() =>
    open.value
      ? withSpring(1)
      : withTiming(0, { duration: 400, easing: Easing.linear })
  );
  const height = useSharedValue(0);
  const animatedStyle = {
    //@ts-ignore
    icon: useAnimatedStyle(() => {
      return {
        transform: [{ rotateZ: `${mix(progress.value, 0, Math.PI)}rad` }],
      };
    }),
  };

  const netOrderValue = getFormattedAmount(legderData.netOrderValue).split('.');

  return (
    <>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.alignItemsCenter,
          globalStyles.pH16,
          globalStyles.pB20,
          { width: ACTUAL_WIDTH },
        ]}
      >
        <View style={[globalStyles.flexColAlFlexStartJcCenter]}>
          <View
            style={[globalStyles.flexRowAlCenter, { width: ACTUAL_WIDTH / 2 }]}
          >
            <Text
              style={[
                globalStyles.poppinRegular14,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {`${Strings.NET_ORD_VAL}: `}
              <Text
                style={[
                  globalStyles.poppinSemiBold14,
                  globalStyles.pL8,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {netOrderValue[0]}
                <Text style={[globalStyles.poppinSemiBold10]}>
                  {netOrderValue[1] ? `.${netOrderValue[1]}` : Strings.DECIMAL}
                </Text>
              </Text>
            </Text>
          </View>
          <AccordionTouchable
            animatedRef={animatedRef}
            height={height}
            open={open}
            touchableStyle={[globalStyles.flexRowAlCenter]}
            sideEffects={() => {
              setMore(!more);
            }}
          >
            <Text
              style={[
                globalStyles.poppinSemiBold12,
                {
                  color: colors['lightTheme'].textFour,
                  textDecorationLine: 'underline',
                  textDecorationColor: colors['lightTheme'].textFour,
                },
              ]}
            >
              {more ? Strings.VIEW_DETS : Strings.HIDE_DETS}
            </Text>
            <Animated.View style={[animatedStyle.icon, globalStyles.mL2]}>
              <Icon
                name="down"
                type="antdesign"
                color={
                  UltimateConfig.APP_NAME === AppName.PHARMCONNECT
                    ? colors['lightTheme'].crayolaBlue
                    : colors['lightTheme'].textFour
                }
                size={12}
              />
            </Animated.View>
          </AccordionTouchable>
        </View>
        <View>
          <CheckoutButton onPress={onPress} />
        </View>
      </View>
      <AccordionT animatedRef={animatedRef} height={height} open={open}>
        <View style={[globalStyles.pH12, globalStyles.pB10]}>
          <Divider style={[globalStyles.divider, globalStyles.mV5]} />
          <LedgerEntry
            amount={getFormattedAmount(legderData.totalOrderValue)}
            entry={Strings.TOTAL_ORDER_VAL}
            amountStyle={[globalStyles.poppinMedium14]}
            entryFontStyle={[
              globalStyles.poppinMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
          />
          <LedgerEntry
            amount={getFormattedAmount(legderData.schemeSavings)}
            entry={Strings.SCHEME_SAV}
            amountStyle={[globalStyles.poppinRegular14]}
            entryFontStyle={[
              globalStyles.poppinMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
            credit
          />
          <LedgerEntry
            amount={getFormattedAmount(legderData.grossOrderValue)}
            entry={Strings.GROSS_ORD_VAL}
            amountStyle={[globalStyles.poppinSemiBold14]}
            entryFontStyle={[
              globalStyles.poppinMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
            equal
          />
          <Divider style={[globalStyles.divider, globalStyles.mV5]} />
          <LedgerEntry
            amount={getFormattedAmount(legderData.tax)}
            entry={Strings.TAX}
            amountStyle={[globalStyles.poppinMedium14]}
            entryFontStyle={[
              globalStyles.poppinMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
          />
        </View>
      </AccordionT>
    </>
  );
};

interface CheckoutButtonProps {
  onPress: () => void;
}

const CheckoutButton: React.FC<CheckoutButtonProps> = ({ onPress }) => {
  const currentTabConfig = useAppSelector(getTabsCurrentIndex);

  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.CART_SCREEN];
  const selectedPos = useAppSelector(getSelectedPos);
  const cartData = useAppSelector(getActivePoOrderFiles);

  const disableCheckout = useMemo(() => {
    const isManualOrdersEmpty = _.isEmpty(
      cartData
        ?.filter((x) => x.importSource === ImportSourceEnum.MANUAL)
        ?.flatMap((x) => x.lines)
    );
    return currentTabIndex === 0 ? isManualOrdersEmpty : _.isEmpty(selectedPos);
  }, [cartData, selectedPos, currentTabIndex]);

  return (
    <GradientButton
      onPress={onPress}
      text={Strings.CHECK_OUT}
      containerStyle={[
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? globalStyles.pV20
          : globalStyles.pV12,
        globalStyles.mL4,
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? globalStyles.borderRd8
          : globalStyles.borderRd50,
        globalStyles.alignItemsCenter,
        {
          width: ACTUAL_WIDTH / 2.5,
        },
      ]}
      gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
      textStyle={[
        globalStyles.poppinBold16,
        globalStyles.textAlignCenter,
        { color: colors['lightTheme'].textTertiary },
      ]}
      disabled={disableCheckout}
    />
  );
};
