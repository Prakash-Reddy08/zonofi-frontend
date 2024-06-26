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
  getCurrentPOFile,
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
  const poFile = useAppSelector(getCurrentPOFile);

  return (
    <>
      <View
        style={[
          globalStyles.flexRowAlCenterJcCenter,
          globalStyles.alignItemsCenter,
          globalStyles.pB10,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcCenter]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mR8]}>
            <Text
              style={[
                globalStyles.ttHovesRegular10,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {`${Strings.NET_ORD_VAL}: `}
              <Text
                style={[
                  globalStyles.ttHovesDemiBold10,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {netOrderValue[0]}
                <Text style={[globalStyles.ttHovesDemiBold10]}>
                  {netOrderValue[1] ? `.${netOrderValue[1]}` : Strings.DECIMAL}
                </Text>
              </Text>
            </Text>
          </View>
          <AccordionTouchable
            animatedRef={animatedRef}
            height={height}
            open={open}
            touchableStyle={[globalStyles.flexRowAlCenter, globalStyles.mB2]}
            sideEffects={() => {
              setMore(!more);
            }}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium10,
                {
                  color: colors['lightTheme'].textFour,
                },
              ]}
            >
              {`·  ${Strings.VIEW_BREAKUP}`}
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
      </View>
      <AccordionT animatedRef={animatedRef} height={height} open={open}>
        <View style={[globalStyles.pH12, globalStyles.pB2]}>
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
      <View style={[globalStyles.pB10, globalStyles.flexRowAlCenterJcCenter]}>
        <CheckoutButton onPress={onPress} />
      </View>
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
          : globalStyles.pV16,
        globalStyles.mL4,
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? globalStyles.borderRd8
          : globalStyles.borderRd10,
        globalStyles.alignItemsCenter,
        {
          width: ACTUAL_WIDTH * 0.95,
        },
      ]}
      gradientColor={Object.values(colors['lightTheme'].shadowGreenGradient)}
      textStyle={[
        globalStyles.poppinBold16,
        globalStyles.textAlignCenter,
        { color: colors['lightTheme'].textTertiary },
      ]}
      disabled={disableCheckout}
    />
  );
};
